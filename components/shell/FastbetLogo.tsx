import Link from "next/link";

type Props = {
  className?: string;
};

export function FastbetLogo({ className = "" }: Props) {
  return (
    <Link
      href="/"
      className={`group flex items-baseline gap-0.5 ${className}`}
    >
      <span className="font-fastbet text-3xl leading-none text-white sm:text-[2rem]">
        Fastbet
      </span>
      <span
        className="relative -top-2 ml-0.5 text-[10px] text-fb-neon opacity-90"
        aria-hidden
      >
        ♔
      </span>
    </Link>
  );
}
