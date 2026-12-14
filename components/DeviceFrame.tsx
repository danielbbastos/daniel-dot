import Image from "next/image";

export type Shot = {
  /** Omitted while the screenshot isn't ready: the frame keeps its size and says so. */
  src?: string;
  alt: string;
  tablet?: boolean;
};

export default function DeviceFrame({ src, alt, tablet }: Shot) {
  return (
    <div className={tablet ? "device tablet" : "device"}>
      <div className="device-screen">
        {src ? (
          <Image src={src} alt={alt} width={590} height={1279} />
        ) : (
          <span>Screenshot coming soon</span>
        )}
      </div>
    </div>
  );
}
