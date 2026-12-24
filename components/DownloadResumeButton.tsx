import { Download } from "lucide-react";
import { buttonVariants, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DownloadResumeButtonProps {
  variant?: ButtonProps["variant"];
  className?: string;
}

// Update this path (and the file in public/resume) when the resume changes.
const resumePath = "/resume/Afner_Sirait_Resume.pdf";

const DownloadResumeButton = ({ variant, className }: DownloadResumeButtonProps) => (
  <a
    href={resumePath}
    download="Afner_Sirait_Resume.pdf"
    className={cn(buttonVariants({ variant }), className)}
  >
    <Download className="h-4 w-4" aria-hidden="true" />
    Download Resume
  </a>
);

export default DownloadResumeButton;
