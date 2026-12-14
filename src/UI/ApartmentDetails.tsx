// pages/ApartmentDetails.tsx - FIXED VERSION
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { DateRangePicker } from "react-date-range";
import { useTranslation } from "react-i18next";
import {
  MapPin,
  Wifi,
  Utensils,
  Bath,
  Bed,
  Waves,
  Users,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Car,
  Coffee,
  Send,
  User,
  Mail,
  MessageSquare,
  Phone,
  Grid,
  Sun,
} from "lucide-react";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import Lightbox from "../Components/Lightbox";
import RatingBadge from "../Components/RatingBadge";
import HouseRulesModal from "../Components/HouseRulesModal";
import { ratings } from "../data/ratings";
import { createReservation } from "../../api/_lib/reservations";
import {
  getApartmentAvailability,
  type BusyRange,
} from "../../api/_lib/apartments";
import { countryCodes } from "../data/countryCodes";
import { joinAddress, joinPhone } from "../utils/contactFields";
import { formatDate } from "../utils/formatDate";
import PhoneCountrySelect from "../Components/PhoneCountrySelect";
import CountrySelect from "../Components/CountrySelect";

const formatDateISO = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Add custom calendar styles
const calendarStyles = `
  .calendar-container {
    width: 100%;
    max-width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    box-sizing: border-box;
  }

  .calendar-container .rdrCalendarWrapper {
    background: transparent;
    color: #000;
    font-size: 14px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }

  .calendar-container .rdrDateRangePickerWrapper {
    display: flex;
    justify-content: center;
    width: 100%;
    max-width: 100%;
  }

  .calendar-container .rdrDefinedRangesWrapper {
    display: none;
  }

  .calendar-container .rdrMonths {
    width: 100%;
    max-width: 100%;
  }

  .calendar-container .rdrMonth {
    width: 100%;
    max-width: 320px;
    padding: 0;
    box-sizing: border-box;
  }

  .calendar-container .rdrMonthAndYearWrapper {
    padding: 0 0 10px 0;
    width: 100%;
    box-sizing: border-box;
  }

  .calendar-container .rdrMonthAndYearPickers select {
    max-width: 100%;
  }

  .calendar-container .rdrDay {
    height: 2.5em;
  }

  .calendar-container .rdrDayNumber span {
    font-size: 14px;
  }

  @media (max-width: 640px) {
    .calendar-container .rdrMonth {
      max-width: 100%;
    }

    .calendar-container .rdrDay {
      height: 2.2em;
    }
  }
`;

// Interface for apartment data
interface ApartmentState {
  name: string;
  detail: string;
  price: number;
  features?: string[];
  images: string[];
}

// Modern Image Gallery Component (same as before, keeping it)
const ModernImageGallery = ({ images }: { images: string[] }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePrevious = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Main Gallery */}
      <div className="relative">
        {/* Mobile Gallery */}
        <div className="lg:hidden">
          <div className="relative aspect-[16/10] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedImage}
                src={images[selectedImage]}
                alt={`Apartment view ${selectedImage + 1}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
              {selectedImage + 1} / {images.length}
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative flex-shrink-0 w-20 h-20 overflow-hidden transition-all ${
                  selectedImage === index ? "ring-2 ring-blue-500" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {selectedImage === index && (
                  <div className="absolute inset-0 bg-blue-500/20" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Gallery Grid */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-4 gap-1">
            {/* Main Large Image */}
            <div className="col-span-2 row-span-2">
              <button
                onClick={() => setIsFullscreen(true)}
                className="relative aspect-square overflow-hidden group cursor-pointer"
              >
                <img
                  src={images[0]}
                  alt="Main apartment view"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 flex items-center space-x-2 text-white">
                    <Grid className="w-5 h-5" />
                    <span className="font-medium">Show all photos</span>
                  </div>
                </div>
              </button>
            </div>

            {/* Grid Images */}
            {images.slice(1, 5).map((image, index) => (
              <button
                key={index}
                onClick={() => {
                  setSelectedImage(index + 1);
                  setIsFullscreen(true);
                }}
                className="relative aspect-square overflow-hidden group cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Apartment view ${index + 2}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {index === 3 && images.length > 5 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-semibold text-lg">
                      +{images.length - 5} more
                    </span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Gallery Lightbox */}
      <AnimatePresence>
        {isFullscreen && (
          <Lightbox
            images={images}
            initialIndex={selectedImage}
            onClose={() => setIsFullscreen(false)}
            altPrefix="Apartment view"
          />
        )}
      </AnimatePresence>
    </>
  );
};

// Enhanced Booking Form Component - FIXED FOR MOBILE
const EnhancedBookingForm = ({
  range,
  price,
  onSubmit,
}: {
  range: any[];
  price: number;
  onSubmit: (formData: any) => Promise<void>;
}) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    guests: "2",
    message: "",
  });
  const [phoneCountryIso, setPhoneCountryIso] = useState(countryCodes[0].iso);
  const [phoneLocal, setPhoneLocal] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [rulesError, setRulesError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!acceptedRules) {
      setRulesError(true);
      return;
    }
    setRulesError(false);
    setIsSubmitting(true);
    const phoneCountry =
      countryCodes.find((c) => c.iso === phoneCountryIso) ?? countryCodes[0];
    try {
      await onSubmit({
        ...formData,
        phone: joinPhone(phoneCountry.dialCode, phoneLocal),
        address: joinAddress({ street, city, postalCode, country }),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const nights = Math.ceil(
    (range[0].endDate.getTime() - range[0].startDate.getTime()) /
      (1000 * 60 * 60 * 24),
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full">
      <div>
        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">
          {t("booking.title")}
        </h3>
        <p className="text-sm lg:text-base text-gray-600">
          {t("booking.subtitle")}
        </p>
      </div>

      {/* Date Summary */}
      <div className="bg-blue-50 rounded-xl p-3 lg:p-4">
        <div className="flex items-center justify-between mb-2 lg:mb-3">
          <div>
            <p className="text-xs lg:text-sm text-gray-600">
              {t("booking.checkIn")}
            </p>
            <p className="text-sm lg:text-base font-semibold text-gray-900">
              {formatDate(range[0].startDate)}
            </p>
          </div>
          <div className="text-gray-400 px-2">→</div>
          <div>
            <p className="text-xs lg:text-sm text-gray-600">
              {t("booking.checkOut")}
            </p>
            <p className="text-sm lg:text-base font-semibold text-gray-900">
              {formatDate(range[0].endDate)}
            </p>
          </div>
        </div>
        <div className="pt-2 lg:pt-3 border-t flex items-center justify-between">
          <div>
            <p className="text-xs lg:text-sm text-gray-600">
              {t("booking.totalNights")}
            </p>
            <p className="text-lg lg:text-xl font-bold text-gray-900">
              {nights}{" "}
              {nights === 1 ? t("booking.night") : t("booking.nights")}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs lg:text-sm text-gray-600">
              {t("booking.totalPrice")}
            </p>
            <p className="text-lg lg:text-xl font-bold text-gray-900">
              €{Math.max(nights, 0) * price}
            </p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-3 lg:space-y-4">
        <div>
          <label className="flex items-center space-x-2 text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
            <User className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{t("booking.fullName")}</span>
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="flex items-center space-x-2 text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
            <Mail className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{t("booking.email")}</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="john@example.com"
          />
        </div>

        <div>
          <label className="flex items-center space-x-2 text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
            <Phone className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{t("booking.phone")}</span>
          </label>
          <div className="flex gap-2">
            <PhoneCountrySelect
              value={phoneCountryIso}
              onChange={setPhoneCountryIso}
            />
            <input
              type="tel"
              value={phoneLocal}
              onChange={(e) => setPhoneLocal(e.target.value)}
              className="flex-1 min-w-0 px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder={t("booking.phoneNumberPlaceholder")}
            />
          </div>
        </div>

        <div>
          <label className="flex items-center space-x-2 text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
            <MapPin className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{t("booking.address")}</span>
          </label>
          <div className="space-y-2">
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder={t("booking.streetPlaceholder")}
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder={t("booking.postalCodePlaceholder")}
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder={t("booking.cityPlaceholder")}
              />
            </div>
            <CountrySelect
              value={country}
              onChange={setCountry}
              placeholder={t("booking.countryPlaceholder")}
              className="px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div>
          <label className="flex items-center space-x-2 text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
            <Users className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{t("booking.guestsLabel")}</span>
          </label>
          <select
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num}{" "}
                {num === 1 ? t("booking.guest") : t("booking.guestsPlural")}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="flex items-center space-x-2 text-xs lg:text-sm font-medium text-gray-700 mb-1 lg:mb-2">
            <MessageSquare className="w-3 h-3 lg:w-4 lg:h-4" />
            <span>{t("booking.specialRequests")}</span>
          </label>
          <textarea
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-3 py-2 lg:px-4 lg:py-3 text-sm lg:text-base border border-gray-200 rounded-lg lg:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            placeholder={t("booking.specialRequestsPlaceholder")}
          />
        </div>
      </div>

      {/* House Rules Acceptance */}
      <div>
        <label className="flex items-start space-x-2 text-xs lg:text-sm text-gray-700">
          <input
            type="checkbox"
            checked={acceptedRules}
            onChange={(e) => {
              setAcceptedRules(e.target.checked);
              if (e.target.checked) setRulesError(false);
            }}
            className="mt-0.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span>
            {t("houseRules.accept")}{" "}
            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="text-blue-600 underline hover:text-blue-700"
            >
              ({t("houseRules.view")})
            </button>
          </span>
        </label>
        {rulesError && (
          <p className="mt-1 text-xs text-red-600">
            {t("houseRules.required")}
          </p>
        )}
      </div>

      <AnimatePresence>
        {showRulesModal && (
          <HouseRulesModal onClose={() => setShowRulesModal(false)} />
        )}
      </AnimatePresence>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full py-3 lg:py-4 rounded-lg lg:rounded-xl text-sm lg:text-base font-semibold text-white transition-all flex items-center justify-center space-x-2 ${
          isSubmitting
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl"
        }`}
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin h-4 w-4 lg:h-5 lg:w-5"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span>{t("booking.sending")}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4 lg:w-5 lg:h-5" />
            <span>{t("booking.sendRequest")}</span>
          </>
        )}
      </motion.button>
    </form>
  );
};

// Main Component - FIXED
function ApartmentDetails() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { state } = useLocation() as { state: ApartmentState };
  const [busyRanges, setBusyRanges] = useState<BusyRange[]>([]);
  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);
  const [notification, setNotification] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const { name, detail, price = 200, images = [] } = state || {};

  const allImages = images.filter(Boolean);

  // Parse apartment details
  const getApartmentInfo = (detail: string) => {
    const capacityMatch = detail?.match(/for (\w+) people/);
    const bedroomMatch = detail?.match(/(\w+) bedroom/);

    const capacityWords: { [key: string]: number } = {
      two: 2,
      three: 3,
      four: 4,
      five: 5,
      six: 6,
    };

    const bedroomWords: { [key: string]: number } = {
      one: 1,
      two: 2,
      three: 3,
    };

    return {
      capacity: capacityMatch ? capacityWords[capacityMatch[1]] || 2 : 2,
      bedrooms: bedroomMatch ? bedroomWords[bedroomMatch[1]] || 1 : 1,
    };
  };

  const { capacity, bedrooms } = getApartmentInfo(detail);

  const apartmentNumber = name?.match(/\d+/)?.[0];
  const bedConfig = apartmentNumber
    ? t(`apartments.a${apartmentNumber}BedConfig`)
    : null;

  useEffect(() => {
    if (!apartmentNumber) return;
    getApartmentAvailability(Number(apartmentNumber))
      .then(setBusyRanges)
      .catch(() => {
        // Keep the calendar fully open if availability can't be fetched.
      });
  }, [apartmentNumber]);

  function getDatesInRange(start: string, end: string): Date[] {
    const dates = [];
    const current = new Date(start);
    // Exclusive of the end date: a guest checking out on this day frees the
    // apartment up for a same-day check-in, so it must stay bookable.
    const endDate = new Date(end);

    while (current < endDate) {
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return dates;
  }

  const disabledDates = busyRanges.flatMap((busy) =>
    getDatesInRange(busy.start, busy.end),
  );

  // Handle form submission
  const handleBookingSubmit = async (formData: any) => {
    // Validate dates
    if (range[0].startDate.getTime() === range[0].endDate.getTime()) {
      setNotification({
        type: "error",
        message: t("booking.validDatesError"),
      });
      setTimeout(() => setNotification({ type: null, message: "" }), 3000);
      return;
    }

    try {
      await createReservation({
        apartment_id: Number(apartmentNumber),
        guest_name: formData.name,
        guest_email: formData.email,
        guest_phone_number: formData.phone,
        guest_address: formData.address,
        start_date: formatDateISO(range[0].startDate),
        end_date: formatDateISO(range[0].endDate),
        note: formData.message,
        guests: Number(formData.guests),
      });

      setNotification({
        type: "success",
        message: t("booking.successMsg"),
      });
    } catch (error) {
      console.error("Error submitting booking request:", error);
      setNotification({
        type: "error",
        message: t("booking.errorMsg"),
      });
    }

    setTimeout(() => setNotification({ type: null, message: "" }), 5000);
  };

  // Amenities configuration
  const amenities = [
    {
      category: t("booking.locationCategory"),
      icon: MapPin,
      items: t("booking.near", { returnObjects: true }) as string[],
    },
    {
      category: t("apartments.details.bedroom"),
      icon: Bed,
      items: [
        ...(bedConfig ? [bedConfig] : []),
        ...(t("apartments.details.bedroomInfo", {
          returnObjects: true,
        }) as string[]),
      ],
    },
    {
      category: t("apartments.details.bath"),
      icon: Bath,
      items: t("apartments.details.bathroom", {
        returnObjects: true,
      }) as string[],
    },
    {
      category: t("apartments.details.kitchen"),
      icon: Utensils,
      items: t("apartments.details.kitchenInfo", {
        returnObjects: true,
      }) as string[],
    },
  ];

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-600 mb-4">{t("booking.noDataMsg")}</p>
          <button
            onClick={() => navigate("/apartments")}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            {t("booking.backToApts")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-[104px]">
      {/* Add custom styles */}
      <style>{calendarStyles}</style>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification.type && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className={`fixed top-24 left-1/2 z-50 px-4 py-3 rounded-xl shadow-lg flex items-center space-x-3 max-w-sm ${
              notification.type === "success"
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {notification.type === "success" ? (
              <Check className="w-5 h-5 flex-shrink-0" />
            ) : (
              <X className="w-5 h-5 flex-shrink-0" />
            )}
            <span className="text-sm font-medium">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 lg:py-8">
          <div className="mb-4 lg:mb-6">
            <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-2">
              {name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 lg:gap-4 text-sm lg:text-base text-gray-600">
              <RatingBadge platform="google" rating={ratings.google} />
              {ratings.booking && (
                <RatingBadge platform="booking" rating={ratings.booking} />
              )}
              <span className="hidden sm:inline">•</span>
              <div className="flex items-center space-x-1">
                <MapPin className="w-3 h-3 lg:w-4 lg:h-4" />
                <span>Kanica</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Users className="w-3 h-3 lg:w-4 lg:h-4" />
                <span>
                  {capacity} {t("booking.guests")}
                </span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1">
                <Bed className="w-3 h-3 lg:w-4 lg:h-4" />
                <span>
                  {bedrooms}{" "}
                  {bedrooms === 1
                    ? t("booking.bedroom")
                    : t("booking.bedrooms")}
                </span>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <ModernImageGallery images={allImages} />
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-6 lg:py-12">
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left Column - Details */}
          <div className="lg:col-span-2 min-w-0 space-y-8 lg:space-y-12">
            {/* Description */}
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-3 lg:mb-4">
                {t("booking.aboutPlace")}
              </h2>
              <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                {t(`apartments.a${name?.match(/\d+/)?.[0]}Info`)}{" "}
                {t("apartments.aboutDesc")}
              </p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 lg:mb-6">
                {t("booking.whatOffers")}
              </h2>
              <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                {amenities.map((category) => (
                  <div key={category.category}>
                    <div className="flex items-center space-x-3 mb-3 lg:mb-4">
                      <div className="w-9 h-9 lg:w-10 lg:h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <category.icon className="w-4 h-4 lg:w-5 lg:h-5 text-blue-600" />
                      </div>
                      <h3 className="text-sm lg:text-base font-semibold text-gray-900">
                        {category.category}
                      </h3>
                    </div>
                    <ul className="space-y-2 ml-12 lg:ml-13">
                      {category.items.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-2 text-gray-600"
                        >
                          <Check className="w-3 h-3 lg:w-4 lg:h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-xs lg:text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Special Features */}
              <div className="mt-6 lg:mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4">
                {[
                  { icon: Wifi, label: t("booking.freeWifi") },
                  {
                    icon: Waves,
                    label: t("booking.pool"),
                    sublabel: t("booking.poolHours"),
                  },
                  { icon: Car, label: t("booking.parking") },
                  { icon: Coffee, label: t("booking.coffee") },
                  { icon: Sun, label: t("booking.terrace") },
                ].map((feature) => (
                  <div
                    key={feature.label}
                    className="bg-gray-50 rounded-lg lg:rounded-xl p-3 lg:p-4 text-center"
                  >
                    <feature.icon className="w-6 h-6 lg:w-8 lg:h-8 text-blue-600 mx-auto mb-1 lg:mb-2" />
                    <span className="text-xs lg:text-sm font-medium text-gray-900 block">
                      {feature.label}
                    </span>
                    {feature.sublabel && (
                      <span className="text-xs text-gray-500 block mt-0.5">
                        {feature.sublabel}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Booking - FIXED */}
          <div className="lg:col-span-1 min-w-0">
            <div className="sticky top-32">
              {/* Price Card */}
              <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg lg:shadow-xl p-4 lg:p-6 mb-4 lg:mb-6">
                <div className="flex items-end justify-between mb-4 lg:mb-6">
                  <div>
                    <span className="text-2xl lg:text-3xl font-bold text-gray-900">
                      €{price}
                    </span>
                    <span className="text-sm lg:text-base text-gray-600">
                      {" "}
                      {t("booking.perNight")}
                    </span>
                  </div>
                  <div className="text-right">
                    <RatingBadge
                      platform="google"
                      rating={ratings.google}
                      showLabel={false}
                      className="text-xs lg:text-sm"
                    />
                    <span className="block text-xs text-gray-500">
                      {t("booking.reviews")}
                    </span>
                  </div>
                </div>

                {/* Calendar - FIXED */}
                <div className="mb-4 lg:mb-6">
                  <h3 className="text-sm lg:text-base font-semibold text-gray-900 mb-3 lg:mb-4">
                    {t("booking.selectDates")}
                  </h3>
                  <div className="calendar-container border rounded-lg lg:rounded-xl overflow-hidden">
                    <DateRangePicker
                      ranges={range}
                      onChange={(item: any) => setRange([item.selection])}
                      disabledDates={disabledDates}
                      minDate={new Date()}
                      rangeColors={["#3b82f6"]}
                      showDateDisplay={false}
                      months={1}
                      direction="horizontal"
                      staticRanges={[]}
                      inputRanges={[]}
                    />
                  </div>
                </div>

                {/* Booking Form */}
                <EnhancedBookingForm
                  range={range}
                  price={price}
                  onSubmit={handleBookingSubmit}
                />
              </div>

              {/* Quick Contact - Hidden on mobile for space */}
              <div className="hidden lg:block bg-gray-50 rounded-2xl p-6">
                <h3 className="font-semibold text-gray-900 mb-4">
                  {t("booking.needHelp")}
                </h3>
                <div className="space-y-3">
                  <a
                    href="tel:+436603106165"
                    className="flex items-center space-x-3 text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+43 660 3106165</span>
                  </a>
                  <a
                    href="https://wa.me/00436603106165"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 text-gray-600 hover:text-green-600 transition-colors"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ApartmentDetails;
