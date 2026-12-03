// Components/HeroSection.tsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Waves, Car, Wifi, Sun } from "lucide-react";
import RatingBadge from "../Components/RatingBadge";
import ReviewsCarousel from "../Components/ReviewsCarousel";
import { ratings } from "../data/ratings";

const HERO_HIGHLIGHTS = [
  { icon: MapPin, key: "beach" },
  { icon: Waves, key: "pool" },
  { icon: Car, key: "parking" },
  { icon: Wifi, key: "wifi" },
  { icon: Sun, key: "terrace" },
] as const;

function Home() {
  const { t } = useTranslation();
  const reviews = t("reviews.list", { returnObjects: true }) as {
    name: string;
    text: string;
  }[];

  return (
    <>
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://woop14abphufecql.public.blob.vercel-storage.com/apartmani_prgic_latest/1_WEB%20Imagebilder_Vila%20Prgic%20Aussenanlage/WEB_Vila%20Prgic_Anlage_021.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/apartments">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-200"
              >
                {t("hero.exploreApartments")}
              </motion.button>
            </Link>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-200"
              >
                {t("hero.checkAvailability")}
              </motion.button>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
          >
            {HERO_HIGHLIGHTS.map(({ icon: Icon, key }) => (
              <div
                key={key}
                className="flex items-center gap-2 text-white/90"
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm md:text-base font-medium">
                  {t(`hero.highlights.${key}`)}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Reviews Section */}
    <section className="bg-white py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex justify-center mb-3">
          <RatingBadge platform="google" rating={ratings.google} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {t("reviews.heading")}
        </h2>
        <p className="text-gray-600 mb-10">{t("reviews.subheading")}</p>
        <ReviewsCarousel reviews={reviews} />
      </div>
    </section>
    </>
  );
}
export default Home;
