import Image from "next/image";
import { cn } from "@/lib/utils";
// To change the photo, replace public/images/profile.jpg. The import puts a content hash in
// the URL, so visitors get the new photo instead of a cached one.
import photo from "@/public/images/profile.jpg";

const ProfilePicture = ({ className }: { className?: string }) => (
  <Image
    src={photo}
    alt="Afner Sirait smiling by the sea at dusk, in glasses and a tan jacket"
    priority
    quality={88}
    // The frame crops the sides from sm up, so these are the widths before cropping.
    sizes="(min-width: 1024px) 461px, (min-width: 640px) 321px, 100vw"
    className={cn("rounded-sm object-cover", className)}
  />
);

export default ProfilePicture;
