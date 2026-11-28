import Image from "next/image";

type PhoneFrameProps = {
  src: string;
  alt: string;
  /** Larger phone mock for service grids */
  size?: "md" | "lg";
  className?: string;
};

const SIZES = {
  md: {
    shell: "w-[132px] sm:w-[148px]",
    imgW: 280,
    imgH: 520,
  },
  lg: {
    shell: "w-[150px] sm:w-[168px]",
    imgW: 320,
    imgH: 600,
  },
} as const;

/** Portrait screenshot inside a simple smartphone bezel */
export default function PhoneFrame({
  src,
  alt,
  size = "md",
  className = "",
}: PhoneFrameProps) {
  const s = SIZES[size];

  return (
    <div className={`mx-auto ${s.shell} ${className}`}>
      <div className="relative rounded-[1.65rem] border-[3px] border-ink bg-ink p-1.5 shadow-[0_12px_30px_rgba(6,20,40,0.22)]">
        <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-slate-700/80" aria-hidden="true" />
        <div className="overflow-hidden rounded-[1.25rem] bg-white aspect-[9/16]">
          <Image
            src={src}
            alt={alt}
            width={s.imgW}
            height={s.imgH}
            className="h-full w-full object-cover object-top"
            sizes="(max-width: 640px) 132px, 168px"
          />
        </div>
      </div>
    </div>
  );
}
