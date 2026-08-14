import { ErrorNotFound } from "@/shared/assets/images";
import Image from "next/image";

const page = () => {
  return (
    <div>
      <Image src={ErrorNotFound} alt="page not found" />
    </div>
  );
};

export default page;
