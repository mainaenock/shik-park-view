import Image from "next/image";
import Link from "next/link";

import { resort, resortMark } from "@/lib/resort";

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label={`${resort.name} home`}>
      <Image className="brand-logo" src={resortMark} alt="" width={64} height={64} />
      <span>
        <span className="brand-name">Shik Park View</span>
        <span className="brand-location">Hotel · Nakuru</span>
      </span>
    </Link>
  );
}
