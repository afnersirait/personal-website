import Image from "next/image";
import { cn } from "@/lib/utils";

// To change the photo, replace public/images/profile.jpg.
const ProfilePicture = ({ className }: { className?: string }) => (
  <Image
    src="/images/profile.jpg"
    alt="Afner Sirait sitting at a wooden cafe table with a phone in hand"
    width={640}
    height={641}
    priority
    sizes="(max-width: 640px) 100vw, 360px"
    className={cn("rounded-sm object-cover", className)}
  />
);

export default ProfilePicture;
