/* eslint-disable @next/next/no-img-element */
import { Card as AntCard, ConfigProvider } from "antd";
import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
import { useRouter } from "next/navigation";

const Card = ({
  title,
  img,
  url,
}: {
  title: string;
  img: StaticImageData;
  url: string;
}) => {
  const router = useRouter();
  const t = useTranslations("Offer");
  return (
    <ConfigProvider
      theme={{
        components: {
          Card: {
            boxShadow: "none",
            boxShadowTertiary: "none",
          },
        },
      }}
    >
      <AntCard
        variant="borderless"
        styles={{
          body: { padding: "0" },
        }}
      >
        <div
          onClick={() => {
            router.push(`${url}`);
          }}
          className="w-full rounded-lg cursor-pointer  pb-2 bg-white"
        >
          <img className="rounded-t-lg" src={img.src} alt={title} />
          <p className="text-sm md:text-base  text-center mt-2 font-medium text-shadow-sm">
            {t(title)}
          </p>
        </div>
      </AntCard>
    </ConfigProvider>
  );
};

export default Card;
