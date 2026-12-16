import mark from "../../assets/logo-mark.svg";

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <img src={mark} alt="" className="h-8 w-16" />
      <span className="text-2xl font-bold tracking-tight text-gray-900">
        Softwraith
      </span>
    </span>
  );
}
