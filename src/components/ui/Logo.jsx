import mark from "../../assets/logo-mark.png";

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-3">
      <img src={mark} alt="" className="h-9 w-auto" />
      <span className="text-2xl font-bold tracking-tight text-gray-900">
        Softwraith
      </span>
    </span>
  );
}
