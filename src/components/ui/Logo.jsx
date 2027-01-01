import logo from "../../assets/logo.png";
import mark from "../../assets/logo-mark.png";

// variant="mark" renders only the "S" icon, for tight spaces.
export default function Logo({ variant = "full", className = "h-11" }) {
  return (
    <img
      src={variant === "mark" ? mark : logo}
      alt="Softwraith"
      className={`${className} w-auto max-w-none shrink-0`}
    />
  );
}
