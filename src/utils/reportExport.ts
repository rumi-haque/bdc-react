
import { jsPDF } from "jspdf";
import 'jspdf-autotable';
import { toast } from "sonner";

interface ReportData {
  phoneNumber: string;
  generatedDate: string;
  isHighRisk: boolean;
  stats: {
    total: number;
    successful: number;
    cancelled: number;
    successRate: string;
  };
  courierStats: Array<{
    name: string;
    total: number;
    successful: number;
    cancelled: number;
    successRate: string;
  }>;
  reportsList: Array<{
    id: number;
    name: string;
    date: string;
    details: string;
  }>;
}

// Generate formatted report data from props
export const getReportData = (phoneNumber: string, stats: any, reports: any) => {
  const reportData = {
    phoneNumber,
    generatedDate: new Date().toLocaleDateString(),
    isHighRisk: reports.length > 3,
    stats: {
      total: stats.summary?.total_parcel || 0,
      successful: stats.summary?.success_parcel || 0,
      cancelled: stats.summary?.cancelled_parcel || 0,
      successRate: `${stats.summary?.success_ratio.toFixed(2) || 0}%`,
    },
    courierStats: Object.entries(stats)
      .filter(([key]) => key !== 'summary')
      .map(([courier, data]: [string, any]) => ({
        name: courier.charAt(0).toUpperCase() + courier.slice(1),
        total: data.total_parcel,
        successful: data.success_parcel,
        cancelled: data.cancelled_parcel,
        successRate: `${data.success_ratio.toFixed(2)}%`,
      })),
    reportsList: reports.map((report: any) => ({
      id: report.id,
      name: report.name,
      date: new Date(report.created_at).toLocaleDateString(),
      details: report.details,
    })),
  };
  
  return reportData;
};

// Export to PDF
export const exportToPDF = (data: ReportData) => {
  try {
    // Create a new PDF document with proper jsPDF instantiation
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });
    
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 15;
    const contentWidth = pageWidth - (margin * 2);
    
    // Add logo and header
    const centerX = pageWidth / 2;
    doc.setFontSize(20);
    doc.setTextColor(40);
    doc.text("Courier Search Service", centerX, 25, { align: 'center' });
    
    doc.setFontSize(16);
    doc.text(`Phone Number Report: ${data.phoneNumber}`, centerX, 35, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on ${data.generatedDate}`, centerX, 42, { align: 'center' });
    
    // Add warning for high risk
    if (data.isHighRisk) {
      doc.setFillColor(255, 240, 240);
      doc.rect(margin, 48, contentWidth, 10, 'F');
      doc.setTextColor(180, 0, 0);
      doc.setFontSize(11);
      doc.text("Warning: This number has been flagged as high risk. Multiple reports received.", centerX, 54, { align: 'center' });
    }
    
    // Add summary statistics
    let yPos = data.isHighRisk ? 65 : 55;
    
    doc.setTextColor(40);
    doc.setFontSize(14);
    doc.text("Courier Statistics", margin, yPos);
    yPos += 7;
    
    doc.setFontSize(10);
    doc.setTextColor(70);
    
    // Summary stats table
    (doc as any).autoTable({
      startY: yPos,
      head: [['Metric', 'Value']],
      body: [
        ['Total Parcels', data.stats.total],
        ['Successful Deliveries', data.stats.successful],
        ['Cancelled Orders', data.stats.cancelled],
        ['Success Rate', data.stats.successRate],
      ],
      headStyles: { fillColor: [155, 135, 245], textColor: 255 },
      theme: 'grid',
      margin: { left: margin, right: margin },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
    
    // Courier breakdown table
    doc.setTextColor(40);
    doc.setFontSize(14);
    doc.text("Courier Breakdown", margin, yPos);
    yPos += 7;
    
    (doc as any).autoTable({
      startY: yPos,
      head: [['Courier', 'Total', 'Successful', 'Cancelled', 'Success Rate']],
      body: data.courierStats.map((courier: any) => [
        courier.name,
        courier.total,
        courier.successful,
        courier.cancelled,
        courier.successRate,
      ]),
      headStyles: { fillColor: [155, 135, 245], textColor: 255 },
      theme: 'striped',
      margin: { left: margin, right: margin },
    });
    
    yPos = (doc as any).lastAutoTable.finalY + 10;
    
    // Reports list
    doc.setTextColor(40);
    doc.setFontSize(14);
    doc.text("Customer Reports", margin, yPos);
    yPos += 7;
    
    if (data.reportsList.length > 0) {
      (doc as any).autoTable({
        startY: yPos,
        head: [['ID', 'Name', 'Date', 'Details']],
        body: data.reportsList.map((report: any) => [
          report.id,
          report.name,
          report.date,
          report.details.length > 100 ? report.details.substring(0, 100) + '...' : report.details,
        ]),
        headStyles: { fillColor: [155, 135, 245], textColor: 255 },
        theme: 'striped',
        margin: { left: margin, right: margin },
        columnStyles: {
          3: { cellWidth: 80 }
        },
      });
    } else {
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text("No reports found.", margin, yPos + 5);
    }
    
    // Add footer
    // Use the correct method to get total pages
    const totalPages = doc.internal.pages.length - 1;
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      
      // Footer
      const footerY = doc.internal.pageSize.getHeight() - 10;
      doc.setFontSize(9);
      doc.setTextColor(120);
      doc.text("Powered by Courier Order Checker", centerX, footerY - 3, { align: 'center' });
      doc.setFontSize(8);
      doc.text(`© ${new Date().getFullYear()} All Rights Reserved`, centerX, footerY, { align: 'center' });
      
      // Page number
      doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, footerY, { align: 'right' });
    }
    
    // Save the PDF
    doc.save(`report-${data.phoneNumber}.pdf`);
    toast.success(`PDF report downloaded successfully`);
  } catch (error) {
    console.error('PDF generation error:', error);
    toast.error("Failed to generate PDF report");
  }
};

// Export to PNG
export const exportToPNG = (phoneNumber: string) => {
  try {
    // For PNG, use image-based approach
    const svgElement = document.querySelector('.recharts-wrapper svg');
    if (svgElement) {
      const svgString = new XMLSerializer().serializeToString(svgElement);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL('image/png');
        
        const link = document.createElement('a');
        link.download = `report-${phoneNumber}.png`;
        link.href = pngFile;
        link.click();
        toast.success(`PNG report downloaded successfully`);
      };
      
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgString)));
    } else {
      toast.error("Failed to find chart for PNG export");
    }
  } catch (error) {
    console.error('PNG generation error:', error);
    toast.error("Failed to generate PNG report");
  }
};
