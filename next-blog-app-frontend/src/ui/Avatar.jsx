import Image from "next/image";

function Avatar({ src, width = 24 }) {
  return (
    <Image
      src={src || "images/avatar.png"}
      alt={src}
      className="rounded-full ring-1 ring-secondary-300 ml-2"
      width={width}
      height={width}
    />
  );
}

export default Avatar;
