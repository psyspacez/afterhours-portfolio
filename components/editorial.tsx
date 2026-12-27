import Image, { getImageProps } from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function imageSrc(file: string) {
  return `${basePath}/images/${file}.webp`;
}

export function Arrow() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

export function HeroPhoto() {
  const common = { alt: "Friends in conversation around a dinner table", sizes: "100vw", fill: true };
  const { props: mobile } = getImageProps({ ...common, src: imageSrc("dinner-mobile") });
  const { props: desktop } = getImageProps({
    ...common, src: imageSrc("dinner"), loading: "eager", fetchPriority: "high",
  });

  return (
    <div className="photo hero-photo">
      <picture>
        <source media="(max-width: 720px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
        <img {...desktop} />
      </picture>
    </div>
  );
}

export function Photo({ file, alt, sizes, className = "" }: {
  file: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image src={imageSrc(file)} alt={alt} sizes={sizes} fill />
    </div>
  );
}

export function Disclosure({ title, text, group, defaultOpen }: { title: string; text: string; group: string; defaultOpen?: boolean }) {
  return (
    <details name={group} className="disclosure" open={defaultOpen}>
      <summary><span>{title}</span><span className="plus" aria-hidden="true" /></summary>
      <p>{text}</p>
    </details>
  );
}
