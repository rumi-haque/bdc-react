
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Image } from "lucide-react";

interface ExportButtonsProps {
  onExport: (type: "pdf" | "png") => void;
  isExporting: boolean;
}

const ExportButtons = ({ onExport, isExporting }: ExportButtonsProps) => {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        className="gap-1"
        onClick={() => onExport("pdf")}
        disabled={isExporting}
      >
        <FileText className="h-4 w-4" />
        <span>{isExporting ? "Generating..." : "PDF"}</span>
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="gap-1"
        onClick={() => onExport("png")}
        disabled={isExporting}
      >
        <Image className="h-4 w-4" />
        <span>{isExporting ? "Generating..." : "PNG"}</span>
      </Button>
    </div>
  );
};

export default ExportButtons;
