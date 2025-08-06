
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Shield, RefreshCw, ArrowLeft } from "lucide-react";

const OtpVerification = () => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  
  const { email, phone } = location.state || {};

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast.error("Please enter the complete 6-digit code");
      return;
    }
    
    setIsLoading(true);
    
    // Simulating API call
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Account verified successfully!");
      navigate("/login");
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;
    
    setIsResending(true);
    setCanResend(false);
    setCountdown(30);
    
    // Simulating resend API call
    setTimeout(() => {
      setIsResending(false);
      toast.success("New verification code sent!");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/20 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img 
              src="/lovable-uploads/542bfe3e-6e31-401c-8e09-a83239aad5de.png" 
              alt="BD Courier Order Ratio Checker" 
              className="h-16 w-auto"
            />
          </div>
          <h1 className="text-3xl font-bold font-heading bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Verify Your Account
          </h1>
          <p className="text-muted-foreground mt-2">Enter the verification code we sent you</p>
        </div>
        
        <Card className="auth-card">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Enter Verification Code</CardTitle>
            <CardDescription>
              We've sent a 6-digit code to {email && phone ? `${email} and ${phone}` : email || phone}
            </CardDescription>
          </CardHeader>
          
          <form onSubmit={handleVerify}>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <InputOTP value={otp} onChange={setOtp} maxLength={6}>
                  <InputOTPGroup>
                    {[0, 1, 2, 3, 4, 5].map((index) => (
                      <InputOTPSlot key={index} index={index} />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>
              
              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">
                  Didn't receive the code?
                </p>
                {canResend ? (
                  <Button
                    type="button"
                    variant="link"
                    onClick={handleResend}
                    disabled={isResending}
                    className="text-primary p-0 h-auto"
                  >
                    {isResending ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Resending...
                      </>
                    ) : (
                      "Resend code"
                    )}
                  </Button>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Resend available in {countdown}s
                  </p>
                )}
              </div>
            </CardContent>
            
            <CardFooter className="flex-col space-y-4">
              <Button 
                type="submit" 
                className="w-full h-12 font-medium shadow-lg hover:shadow-xl transition-all duration-200" 
                disabled={isLoading || otp.length !== 6}
              >
                {isLoading ? "Verifying..." : "Verify Account"}
              </Button>
              
              <Link 
                to="/register" 
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to registration
              </Link>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default OtpVerification;
