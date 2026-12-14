import logoSrc from "@/assets/logo.webp";

export function Logo({
  className = "",
  invert = false,
  loading = "eager",
}: {
  className?: string;
  invert?: boolean;
  loading?: "eager" | "lazy";
}) {
  return (
    <img
      src={logoSrc}
      loading={loading}
      alt="Театр имени Пушкина"
      className={`h-10 w-auto sm:h-12 ${invert ? "brightness-0 invert" : ""} ${className}`}
      width={304}
      height={83}
    />
  );
}
