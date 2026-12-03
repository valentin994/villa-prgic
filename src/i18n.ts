import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    resources: {
      en: {
        translation: {
          navigation: {
            home: "Home",
            apartments: "Apartments",
            region: "Region",
            gallery: "Gallery",
            contact: "Contact",
            book: "Book",
          },
          gallery: {
            heading: "Gallery",
            subheading:
              "A closer look at Villa Prgić — the grounds, our traditional peka evenings, and the nearby beaches.",
            categories: {
              exterior: "Outside the House",
              peka: "Traditional Peka",
              beach: "Beach & Sea",
            },
          },
          hero: {
            part1: "Find your ideal stay",
            part2: "Ideal stay",
            title: "Find Your Ideal Stay",
            subtitle:
              "Comfortable apartments in Kanica, Croatia — steps from the sea",
            exploreApartments: "Explore Apartments",
            checkAvailability: "Check Availability",
            highlights: {
              beach: "5 min to the beach",
              pool: "Private pool",
              parking: "Free parking",
              wifi: "Free Wi-Fi",
              terrace: "Konoba & BBQ terrace",
            },
          },
          reviews: {
            heading: "What Our Guests Say",
            subheading: "Real reviews from real guests",
            list: [
              {
                name: "Mladen Goreta",
                text: "A pleasant place to spend your holiday — a flawless five out of five.",
              },
              {
                name: "Ivana Tanjga",
                text: "A perfect five out of five, everything is flawless! Highly recommend 🤗",
              },
              {
                name: "Manuel Siegwart",
                text: "We've been there twice already. I highly recommend it. The peace and quiet are simply indescribable.\n\nThe apartments and the pool are very well maintained, which makes a longer stay easy. Mirjana also prepares a fantastic breakfast. She's very easy to talk to and takes wonderful care of everything. Thank you so much, dear Mirjana! We would love to come back again.",
              },
            ],
          },
          apartman: "Apartment",
          istrazi: "Explore",
          cta: {
            part1: "Book now",
            part2: "your ideal",
            part3: "stay",
            dateA: "Full Name",
            dateD: "Departure date",
            sendI: "Send inquiry",
          },
          hosts: {
            your: "Your",
            hosts: "Hosts",
            anteInfo:
              "Ante is your friendly host, passionate about sharing the beauty of his seaside apartments. A local fishing enthusiast, he’s always happy to share tips or stories about life by the sea. Ante is dedicated to making your stay comfortable and memorable!",
            mirjanaInfo:
              "Mirjana is your welcoming host, ensuring every detail of her seaside apartments reflects warmth and comfort. She loves meeting new people and takes pride in creating a relaxing getaway for her guests. With Mirjana, you’ll feel right at home by the sea!",
          },
          apartments: {
            welcome: "Welcome",
            welcomeInfo:
              "Our charming house offers three comfortable apartments, each thoughtfully designed to feel like home. Whether you’re looking for a one-bedroom retreat or more space to share, you’ll find an apartment that fits your needs.",
            a1Info:
              "A one bedroom apartment for two adults and two children (up to 12 years).",
            a2Info: "A three bedroom apartment for six people.",
            a3Info: "A one bedroom apartment for two people.",
            a1BedConfig: "1 bed (2 × 1.80 m) + 1 sofa bed",
            a2BedConfig: "3 beds (2 × 1.80 m each)",
            a3BedConfig: "1 bed (2 × 1.60 m)",
            from: "From",
            availableNow: "Available now",
            viewDetails: "View Details",
            searchPlaceholder: "Search apartments...",
            sortFeatured: "Featured",
            sortPriceLow: "Price: Low to High",
            sortPriceHigh: "Price: High to Low",
            countLabel: "apartments available",
            aboutDesc:
              "This beautiful apartment offers a perfect blend of comfort and Croatian coastal charm. Located in the peaceful village of Kanica, just minutes from pristine beaches and the charming town of Rogoznica.",
            details: {
              nearby: "Nearby",
              near: [
                "Krka National Park",
                "Marshal Marmont's Gloriette",
                "St. Mark’s Tower",
                "Malaria Park",
                "Kamerlengo Tower",
                "Fortin Park",
              ],
              bath: "Bathroom",
              bathroom: [
                "Toilet paper",
                "Towels",
                "Shower cabin",
                "Private bathroom",
                "Toilet",
                "Free toiletries",
                "Hairdryer",
              ],
              wifi: "WiFi is available and free throughout the property",
              bedroom: "Bedroom",
              bedroomInfo: ["Bed linen", "Wardrobe"],
              kitchen: "Kitchen",
              kitchenInfo: [
                "Dining table",
                "Coffee machine",
                "Cleaning products",
                "Toaster",
                "Stovetop",
                "Oven",
                "Kitchenware",
                "Electric kettle",
                "Dishwasher",
                "Microwave",
                "Refrigerator",
              ],
            },
          },
          region: {
            heading: "Discover Croatia",
            heroSubtitle:
              "From historic Split to charming Rogoznica, discover the treasures of the Dalmatian coast",
            dSplit: "Discover Split: The Heart of the Dalmatian Coast",
            splitInfo:
              "Nestled on Croatia’s stunning Dalmatian coast, Split is a city where ancient history meets modern Mediterranean life. As the country’s second-largest city, it boasts a perfect blend of culture, history, and vibrant seaside charm. With its UNESCO-listed Old Town, crystal-clear Adriatic waters, and lively atmosphere, Split is a must-visit destination. Top Attractions in Split",
            attractions: "Top attractions in Split",
            dPalace: "Diocletian’s Palace 🏛",
            dPalaceInfo:
              "The centerpiece of Split, Diocletian’s Palace, was built in the 4th century by the Roman Emperor Diocletian. Today, this massive ancient structure forms the heart of the Old Town, with narrow alleys, charming cafés, and historic landmarks hidden within its walls.",
            riva: "Riva Promenade 🌊",
            rivaInfo:
              "The centerpiece of Split, Diocletian’s Palace, was built in the 4th century by the Roman Emperor Diocletian. Today, this massive ancient structure forms the heart of the Old Town, with narrow alleys, charming cafés, and historic landmarks hidden within its walls.",
            marjan: "Marjan Hill 🌿",
            marjanInfo:
              "The centerpiece of Split, Diocletian’s Palace, was built in the 4th century by the Roman Emperor Diocletian. Today, this massive ancient structure forms the heart of the Old Town, with narrow alleys, charming cafés, and historic landmarks hidden within its walls.",
            bacvice: "Bacvice Beach 🏖",
            bacviceInfo:
              "The centerpiece of Split, Diocletian’s Palace, was built in the 4th century by the Roman Emperor Diocletian. Today, this massive ancient structure forms the heart of the Old Town, with narrow alleys, charming cafés, and historic landmarks hidden within its walls.",
            mestrovic: "Mestrovic Gallery 🎨",
            mestrovicInfo:
              "The centerpiece of Split, Diocletian’s Palace, was built in the 4th century by the Roman Emperor Diocletian. Today, this massive ancient structure forms the heart of the Old Town, with narrow alleys, charming cafés, and historic landmarks hidden within its walls.",
            rogoznica: "Rogoznica: A Hidden Gem on the Dalmatian Coast",
            rogoznicaInfo:
              "Located between Split and Šibenik, Rogoznica is a charming seaside town known for its pristine beaches, crystal-clear waters, and a laid-back Mediterranean vibe. Unlike larger tourist hotspots, Rogoznica offers a peaceful retreat with stunning natural beauty, traditional Dalmatian charm, and plenty of activities for visitors.",
            rAttractions: "Top Attractions in Rogoznica",
            marina: "Marina Frapa ⛵",
            marinaInfo:
              "One of the most beautiful marinas in the Adriatic, Marina Frapa is the heart of Rogoznica’s social and nightlife scene. It’s a top destination for yachters and visitors looking to enjoy waterfront restaurants, bars, and luxury amenities.",
            dragon: "Dragon’s Eye Lake (Zmajevo Oko) 🌊",
            dragonInfo:
              "This natural saltwater lake is surrounded by cliffs and filled with legends. Locals say the lake has mysterious properties, and its waters change color due to unique biological activity. It’s a great spot for swimming and cliff diving.",
            oldTown: "Rogoznica Old Town 🏡",
            oldTownInfo:
              "Strolling through Rogoznica’s old stone streets, you’ll find charming houses, cozy cafés, and a traditional Dalmatian atmosphere. The town retains its fishing village feel, offering a glimpse into authentic Croatian coastal life.",
            promenada: "Promenade & Beaches 🏖",
            promenadaInfo:
              "The town boasts a beautiful seaside promenade, perfect for sunset walks, lined with bars and restaurants. Nearby, you'll find stunning pebble and rocky beaches like Šepurina Beach and Miline Beach, known for their crystal-clear waters and family-friendly environment.",
            planka: "Cape Planka 🌅",
            plankaInfo:
              "The southernmost point of Rogoznica, Cape Planka, is where winds and sea currents collide, creating dramatic waves and stunning views. It’s a historical place, mentioned in ancient maritime records.",
            dSibenik: "Discover Šibenik: The Cathedral City",
            sibenik: "Šibenik 🏰",
            sibenikInfo:
              "Just a short drive from Villa Prgić, Šibenik is one of the best-preserved historic towns on the Adriatic. Its stone-paved Old Town climbs steeply from the harbor to four medieval fortresses, with the UNESCO-listed St. James Cathedral at its heart. Šibenik is also the gateway to the Kornati Islands and Krka National Park, making it a perfect base for a day of exploring.",
            sAttractions: "Top Attractions in Šibenik",
            stJames: "St. James Cathedral ⛪",
            stJamesInfo:
              "A UNESCO World Heritage masterpiece built entirely from stone without wooden supports — a unique 15th-century engineering achievement by local architects Juraj Dalmatinac and Nikola Firentinac.",
            stMichael: "St. Michael's Fortress 🏰",
            stMichaelInfo:
              "Perched above the Old Town, this medieval fortress offers sweeping views over the Adriatic and the surrounding islands, and hosts open-air concerts during the summer months.",
            stNicholas: "St. Nicholas Fortress 🌊",
            stNicholasInfo:
              "Guarding the narrow channel at the harbor entrance, this UNESCO-listed Renaissance fortress is reachable only by boat and remains remarkably well preserved.",
            sibenikOldTown: "Šibenik Old Town 🏘",
            sibenikOldTownInfo:
              "A maze of steep stone stairways, hidden squares, and centuries-old houses climbing from the harbor to St. Michael's Fortress — one of the best-preserved medieval old towns on the Adriatic coast.",
            regionalHeading: "Beyond the Coast",
            regionalSubheading:
              "A handful of bigger day trips, grouped by what kind of traveller you are.",
            krka: "Krka National Park 💧",
            krkaInfo:
              "Famous for its cascading waterfalls, turquoise pools, and scenic walking trails through Mediterranean forest.",
            krkaType: "National Park",
            klis: "Klis Fortress 🏯",
            klisInfo:
              "A dramatic hilltop fortress with centuries of military history and sweeping views over Split and the surrounding valley.",
            klisType: "Historic Fortress",
            biokovo: "Biokovo Nature Park ⛰️",
            biokovoInfo:
              "Croatia's second-highest mountain range towers above the Makarska Riviera. Wind up the hairpin mountain road for panoramic hiking trails and the Biokovo Skywalk, a glass viewing platform suspended above a 1,200-metre drop.",
            biokovoType: "Mountain & Nature Park",
            travelInfo: "Travel Information",
            byCar: "By Car",
            bestTime: "Best Time",
            minutesSuffix: "minutes",
            morning: "Morning",
            sunset: "Sunset",
            afternoon: "Afternoon",
            distanceToRogoznica: "Distance to Rogoznica",
            distanceToSibenik: "Distance to Šibenik",
            distanceToSplit: "Distance to Split",
            nearestBeach: "Nearest Beach",
            airport: "Airport",
            thingsToDo: "Things to Do in the Area",
            readyToExplore: "Ready to Explore?",
            bookCta:
              "Book your stay with us and discover all these amazing places",
            checkAvailability: "Check Availability",
            swimmingBeaches: "Swimming & Beaches",
            swimmingBeachesCount: "15+ beaches",
            boatTours: "Boat Tours",
            boatToursCount: "Daily trips",
            freshSeafood: "Fresh Seafood",
            freshSeafoodCount: "20+ restaurants",
            hikingTrails: "Hiking Trails",
            hikingTrailsCount: "10+ routes",
            photoSpots: "Photo Spots",
            photoSpotsCount: "30+ locations",
            localCafes: "Local Cafes",
            localCafesCount: "50+ options",
            shipTourism: "Ship & Boat Tourism",
            shipTourismCount: "Marinas & excursions",
            activeTourism: "Active Tourism",
            activeTourismCount: "Cycling, diving & more",
          },
          impressum: {
            title: "Impressum",
            subtitle: "Legal disclosure pursuant to Croatian law",
            operatorHeading: "Operator",
            contactHeading: "Contact",
            responsibleHeading: "Responsible for Content",
            responsibleText: "Mirjana Prgić, at the address above.",
            disputeHeading: "Dispute Resolution",
            disputeText:
              "The European Commission provides an online dispute-resolution platform. We are not obliged to participate in a dispute-resolution procedure before a consumer arbitration board, but we are willing to do so.",
            liabilityHeading: "Liability for Content",
            liabilityText:
              "The content of this website has been created with the utmost care. However, we cannot guarantee the accuracy, completeness, or timeliness of the information provided.",
            copyrightHeading: "Copyright",
            copyrightText:
              "All content and works on this website are subject to Croatian copyright law. Reproduction, processing, distribution, or any form of commercialisation beyond the scope of copyright law requires the prior written consent of Mirjana Prgić.",
            jurisdictionHeading: "Competent Court",
            jurisdictionText:
              "For any disputes arising from this website or the services offered, the competent court is the Municipal Court in Šibenik, Croatia.",
          },
          privacy: {
            title: "Privacy Policy",
            updated: "Last updated: June 2025",
            controllerHeading: "1. Data Controller",
            dataHeading: "2. Data We Collect",
            dataIntro: "When you submit a booking inquiry we collect:",
            dataItems: [
              "Full name",
              "Email address",
              "Phone number (optional)",
              "Preferred dates and number of guests",
              "Any message you voluntarily include",
            ],
            purposeHeading: "3. Purpose of Processing",
            purposeText:
              "Your data is used solely to respond to your inquiry and, if you proceed to book, to manage your reservation. We do not use your data for automated profiling or sell it to third parties.",
            legalHeading: "4. Legal Basis",
            legalText:
              "Processing is based on your consent (Article 6(1)(a) GDPR) when you submit the contact form, and on the performance of a contract (Article 6(1)(b) GDPR) when a booking is made.",
            retentionHeading: "5. Data Retention",
            retentionText:
              "Inquiry data is retained for up to 12 months. Booking-related data is kept for 7 years to comply with Croatian accounting and tax regulations.",
            rightsHeading: "6. Your Rights",
            rightsIntro: "Under the GDPR you have the right to:",
            rightsItems: [
              "Access the personal data we hold about you",
              "Request correction of inaccurate data",
              "Request deletion of your data",
              "Object to or restrict processing",
              "Lodge a complaint with the Croatian Personal Data Protection Agency (AZOP)",
            ],
            rightsContact:
              "To exercise any right, contact us at info@apartmani-prgic.hr.",
            cookiesHeading: "7. Cookies",
            cookiesText:
              "This website uses only technically necessary cookies required for basic functionality. No tracking or advertising cookies are used.",
          },
          terms: {
            title: "Terms & Conditions",
            updated: "Last updated: June 2025",
            scopeHeading: "1. Scope",
            scopeText:
              "These Terms & Conditions govern the rental of apartments at Villa Prgić, Kanica 265, 22010 Kanica, Croatia. By submitting a booking inquiry or confirming a reservation you agree to these terms.",
            reservationsHeading: "2. Reservations",
            reservationsText:
              "A reservation is confirmed only after you receive a written confirmation from Villa Prgić and the agreed deposit has been received.",
            paymentHeading: "3. Payment",
            paymentText:
              "A deposit of 30% of the total rental price is required to confirm the reservation. The remaining balance is due no later than 14 days before arrival.",
            cancellationHeading: "4. Cancellation Policy",
            cancellationItems: [
              "Cancellation more than 30 days before arrival: full deposit refund.",
              "Cancellation 15–30 days before arrival: 50% of the deposit is retained.",
              "Cancellation fewer than 15 days before arrival: no refund.",
            ],
            cancellationNote:
              "We strongly recommend travel insurance to cover unforeseen cancellations.",
            checkinHeading: "5. Check-in & Check-out",
            checkinText:
              "Check-in is from 15:00 and check-out is by 10:00. Early check-in or late check-out may be arranged subject to availability and an additional fee.",
            obligationsHeading: "6. Guest Obligations",
            obligationsItems: [
              "Guests must treat the property and its contents with care.",
              "Smoking inside apartments is strictly prohibited.",
              "Quiet hours are from 22:00 to 08:00.",
              "The number of occupants may not exceed the stated apartment capacity.",
              "Pets are not permitted without prior written consent.",
            ],
            liabilityHeading: "7. Liability",
            liabilityText:
              "Villa Prgić is not liable for loss, theft, or damage to guests’ personal belongings. Guests are liable for any damage caused to the property during their stay.",
            governingHeading: "8. Governing Law",
            governingText:
              "These terms are governed by the laws of the Republic of Croatia. Any disputes shall be subject to the exclusive jurisdiction of the courts in Šibenik, Croatia.",
            contactHeading: "9. Contact",
            contactText:
              "For questions regarding these terms contact us at info@apartmani-prgic.hr or +43 660 3106165.",
          },
          contact: {
            title: "Get in Touch",
            subtitle:
              "We're here to help you plan your perfect Croatian getaway. Reach out to us anytime!",
            phone: "Phone",
            whatsapp: "WhatsApp",
            location: "Location",
            quickResponse: "Quick Response",
            sendMessage: "Send us a Message",
            formSubtitle:
              "Fill out the form below and we'll get back to you as soon as possible.",
            yourName: "Your Name",
            emailAddress: "Email Address",
            yourAddress: "Your Address",
            addressPlaceholder: "Street, City, Country",
            checkIn: "Check-in Date",
            checkOut: "Check-out Date",
            preferredApt: "Preferred Apartment",
            selectApt: "Select an apartment",
            apt1: "Apartment 1 – 2 adults + 2 children",
            apt2: "Apartment 2 – 6 guests",
            apt3: "Apartment 3 – 2 guests",
            yourMessage: "Your Message",
            messagePlaceholder:
              "Tell us about your travel plans, special requests, or any questions...",
            sending: "Sending...",
            sendBtn: "Send Message",
            officeHours: "Office Hours",
            whenAvailable: "When we're available",
            monFri: "Monday – Friday",
            saturday: "Saturday",
            sunday: "Sunday",
            whatsappNote:
              "We respond to WhatsApp messages within 2 hours during office hours.",
            findUs: "Find Us",
            getDirections: "Get Directions",
            connectWith: "Connect With Us",
            successMsg:
              "Message sent successfully! We'll get back to you within 24 hours.",
            errorMsg:
              "Something went wrong. Please try again or contact us directly.",
          },
          booking: {
            title: "Book Your Stay",
            subtitle: "Fill in your details to reserve",
            checkIn: "Check-in",
            checkOut: "Check-out",
            totalNights: "Total nights",
            night: "night",
            nights: "nights",
            totalPrice: "Total price",
            fullName: "Full Name",
            email: "Email",
            phone: "Phone",
            phoneNumberPlaceholder: "91 234 5678",
            address: "Address",
            streetPlaceholder: "Street & house number",
            cityPlaceholder: "City",
            postalCodePlaceholder: "Postal code",
            countryPlaceholder: "Country",
            guestsLabel: "Number of Guests",
            guest: "Guest",
            guestsPlural: "Guests",
            specialRequests: "Special Requests",
            specialRequestsPlaceholder: "Any special requests...",
            sending: "Sending...",
            sendRequest: "Send Request",
            selectDates: "Select Dates",
            perNight: "/ night",
            reviews: "reviews",
            back: "Back",
            needHelp: "Need Help?",
            aboutPlace: "About this place",
            whatOffers: "What this place offers",
            freeWifi: "Free WiFi",
            pool: "Pool",
            poolHours: "Open 09:00–20:00",
            parking: "Parking",
            coffee: "Coffee",
            terrace: "Private Terrace",
            locationCategory: "Location",
            near: [
              "5 min to beach",
              "10 min to Rogoznica",
              "45 min to Split",
              "35 min to airport",
            ],
            guests: "guests",
            bedroom: "bedroom",
            bedrooms: "bedrooms",
            validDatesError: "Please select valid check-in and check-out dates",
            successMsg:
              "Booking request sent successfully! We'll contact you within 24 hours.",
            errorMsg: "Failed to send booking request. Please try again.",
            noDataMsg: "No apartment data available",
            backToApts: "Back to Apartments",
          },
          houseRules: {
            title: "House Rules",
            accept: "I have read and accept the House Rules",
            view: "View House Rules",
            close: "Close",
            required: "Please accept the house rules to continue.",
            sections: [
              {
                heading: "Events & Guests",
                text:
                  "No parties, weddings or other events are allowed. To comply with the host regulations, no more guests than those who booked the accommodation are permitted to stay overnight or remain on the property during your stay. Additional guests, friends, etc. are not allowed to stay or visit.",
              },
              {
                heading: "Conduct & Noise",
                text:
                  "Drug use and prostitution will not be tolerated. No nudity. No filming or recording of adult material. Loud music is not allowed at any time, including noise, animal imitations, or similar sounds. We reserve the right to ask any guest who uses foul language, disturbs the peace of neighbors, or breaks any of these rules to leave without a refund and without return of the security deposit.",
              },
              {
                heading: "Property Care & Registration",
                text:
                  "Please respect our property, equipment, and furnishings. All electrical appliances (air conditioning, TV, etc.) and lights must be turned off when you are not at home. Before leaving the apartment, please close all doors and windows. Loud noise is not allowed between 2 pm–4 pm and 10 pm–8 am. The pool is open from 8 am to 8 pm. No glass or fragile objects are allowed near the pool. In accordance with Croatian law, every guest must provide a photo ID or passport for registration. All facilities and equipment, inside and outside the apartment, are used at your own risk.",
              },
              {
                heading: "Liability",
                text:
                  "The owner cannot be held liable for any injury or damage resulting from improper use of the apartment's contents or facilities. The apartment is located in a quiet, peaceful neighborhood; however, we are not responsible for noise caused by construction work or other activity in the surrounding area.",
              },
              {
                heading: "Pool Rules",
                text:
                  "The following are strictly forbidden: jumping or splashing in the pool, repeatedly entering and exiting the pool, showering continuously in the outdoor shower, using shampoo in the pool or outdoor shower, entering the pool while wearing sun protection (even waterproof products), and leaving the air conditioning or other devices running when you are not in the apartment.",
              },
              {
                heading: "Grill Use",
                text:
                  "The grill may be used between 11 am and 8 pm. Anyone using the grill is required to clean it immediately afterward.",
              },
              {
                heading: "Breach of Rules",
                text:
                  "Breaking the house rules will result in cancellation of the reservation without any refund, as that would be your own decision.",
              },
            ],
          },
          footer: {
            stayUpdated: "Stay Updated",
            offerSubtitle: "Get exclusive offers and travel tips",
            emailPlaceholder: "Your email address",
            subscribe: "Subscribe",
            quickLinks: "Quick Links",
            contactUs: "Contact Us",
            followUs: "Follow Us",
            legal: "Legal",
            tagline: "Your home in Croatia",
            description:
              "Experience the perfect blend of comfort and Croatian coastal charm at our beautiful apartments in Kanica.",
            verified: "Verified",
            since: "Since 2022",
            madeWith: "Made with",
            inCroatia: "in Croatia",
            language: "Language:",
            exploreRegion: "Explore Region",
            subscribeSuccess: "Thanks for subscribing!",
            invalidEmail: "Please enter a valid email address.",
          },
        },
      },
      de: {
        translation: {
          navigation: {
            home: "Startseite",
            apartments: "Apartments",
            region: "Region",
            gallery: "Galerie",
            contact: "Kontakt",
            book: "Buchen",
          },
          gallery: {
            heading: "Galerie",
            subheading:
              "Ein genauerer Blick auf die Villa Prgić – das Grundstück, unsere traditionellen Peka-Abende und die nahen Strände.",
            categories: {
              exterior: "Außenbereich",
              peka: "Traditionelle Peka",
              beach: "Strand & Meer",
            },
          },
          hero: {
            part1: "Finden Sie Ihren idealen Aufenthalt",
            part2: "idealen Aufenthalt",
            title: "Finden Sie Ihren idealen Aufenthalt",
            subtitle:
              "Gemütliche Apartments in Kanica, Kroatien – direkt am Meer",
            exploreApartments: "Apartments erkunden",
            checkAvailability: "Verfügbarkeit prüfen",
            highlights: {
              beach: "5 Min. zum Strand",
              pool: "Privater Pool",
              parking: "Kostenloser Parkplatz",
              wifi: "Kostenloses WLAN",
              terrace: "Konoba & Grillterrasse",
            },
          },
          reviews: {
            heading: "Das sagen unsere Gäste",
            subheading: "Echte Bewertungen von echten Gästen",
            list: [
              {
                name: "Mladen Goreta",
                text: "Ein angenehmer Ort für den Jahresurlaub – eine makellose Fünf von fünf.",
              },
              {
                name: "Ivana Tanjga",
                text: "Eine makellose Fünf, alles ist perfekt! Ich empfehle es sehr 🤗",
              },
              {
                name: "Manuel Siegwart",
                text: "Wir waren schon zweimal dort. Ich kann es nur wärmstens empfehlen. Die Ruhe und Stille sind einfach unbeschreiblich.\n\nDie Apartments und der Pool werden sehr gut gepflegt, was einen längeren Aufenthalt angenehm macht. Mirjana bereitet außerdem ein fantastisches Frühstück zu. Mit ihr lässt sich sehr leicht reden und sie kümmert sich wirklich wunderbar um alles. Vielen lieben Dank, liebe Mirjana! Wir würden gerne wieder zurückkommen.",
              },
            ],
          },
          apartman: "Apartment",
          istrazi: "Erkunde",
          cta: {
            part1: "vollständiger Name",
            part2: "idealen",
            part3: "Aufenthalt",
            dateA: "Ankunftsdatum",
            dateD: "Abreisedatum",
            sendI: "Anfrage senden",
          },
          hosts: {
            your: "Ihre",
            hosts: "Gastgeber",
            anteInfo:
              "Ante ist Ihr freundlicher Gastgeber, der mit Leidenschaft die Schönheit seiner Apartments am Meer teilt. Als begeisterter Angler gibt er gerne Tipps oder erzählt Geschichten über das Leben am Meer. Ante setzt alles daran, Ihren Aufenthalt angenehm und unvergesslich zu machen!",
            mirjanaInfo:
              "Mirjana ist Ihre herzliche Gastgeberin, die darauf achtet, dass jedes Detail ihrer Apartments am Meer Wärme und Komfort ausstrahlt. Sie liebt es, neue Menschen kennenzulernen, und ist stolz darauf, ihren Gästen eine erholsame Auszeit zu bieten. Bei Mirjana fühlen Sie sich direkt wie zu Hause am Meer!",
          },
          apartments: {
            welcome: "Willkommen",
            welcomeInfo:
              "Unser charmantes Haus bietet drei komfortable Apartments, die alle mit viel Liebe zum Detail gestaltet wurden, damit Sie sich wie zu Hause fühlen. Ob Sie eine Einzimmer-Oase oder mehr Platz zum Teilen suchen – hier finden Sie die passende Unterkunft für Ihre Bedürfnisse.",
            a1Info:
              "Ein Apartment mit einem Schlafzimmer für zwei Erwachsene und zwei Kinder (bis 12 Jahre).",
            a2Info: "Ein Apartment mit drei Schlafzimmern für sechs Personen",
            a3Info: "Ein Apartment mit einem Schlafzimmern für zwei Personen",
            a1BedConfig: "1 Bett (2 × 1,80 m) + 1 Schlafsofa",
            a2BedConfig: "3 Betten (je 2 × 1,80 m)",
            a3BedConfig: "1 Bett (2 × 1,60 m)",
            from: "Ab",
            availableNow: "Jetzt verfügbar",
            viewDetails: "Details anzeigen",
            searchPlaceholder: "Apartments suchen...",
            sortFeatured: "Empfohlen",
            sortPriceLow: "Preis: Aufsteigend",
            sortPriceHigh: "Preis: Absteigend",
            countLabel: "Apartments verfügbar",
            aboutDesc:
              "Dieses schöne Apartment bietet eine perfekte Mischung aus Komfort und kroatischem Küstencharme. Gelegen im ruhigen Dorf Kanica, nur wenige Minuten von unberührten Stränden und dem charmanten Städtchen Rogoznica entfernt.",
            details: {
              nearby: "In der Nähe",
              near: [
                "Nationalpark Krka",
                "Gloriette von Marschall Marmont",
                "Turm St. Mark",
                "Park Malaria",
                "Turm Kamerlengo",
                "Park Fortin",
              ],
              bath: "Badezimmer",
              bathroom: [
                "Toilettenpapier",
                "Handtücher",
                "Duschkabine",
                "Eigenes Badezimmer",
                "WC",
                "Kostenlose Pflegeprodukte",
                "Haartrockner",
              ],
              wifi: "WLAN ist auf dem gesamten Grundstück kostenlos verfügbar",
              bedroom: "Schlafzimmer",
              bedroomInfo: ["Bettwäsche", "Schrank"],
              kitchen: "Küche",
              kitchenInfo: [
                "Esstisch",
                "Kaffeemaschine",
                "Reinigungsmittel",
                "Toaster",
                "Kochplatten",
                "Backofen",
                "Küchenutensilien",
                "Wasserkocher",
                "Geschirrspüler",
                "Mikrowelle",
                "Kühlschrank",
              ],
            },
          },
          region: {
            heading: "Entdecke Kroatien",
            heroSubtitle:
              "Von historischem Split bis zum charmanten Rogoznica – entdecken Sie die Schätze der dalmatinischen Küste",
            dSplit: "Entdecke Split: Das Herz der dalmatinischen Küste",
            splitInfo:
              "Eingebettet an Kroatiens atemberaubender dalmatinischer Küste ist Split eine Stadt, in der antike Geschichte auf modernes mediterranes Leben trifft. Als zweitgrößte Stadt des Landes bietet sie eine perfekte Mischung aus Kultur, Geschichte und lebendigem Küstencharme. Mit ihrer zum UNESCO-Weltkulturerbe gehörenden Altstadt, dem kristallklaren Adriatischen Meer und ihrer lebhaften Atmosphäre ist Split ein absolutes Muss für jeden Besucher.",
            attractions: "Top-Sehenswürdigkeiten in Split",
            dPalace: "Diokletianspalast 🏛",
            dPalaceInfo:
              "Das Herzstück von Split ist der Diokletianspalast, der im 4. Jahrhundert vom römischen Kaiser Diokletian erbaut wurde. Heute bildet dieser riesige antike Bau das Zentrum der Altstadt, mit engen Gassen, charmanten Cafés und historischen Sehenswürdigkeiten, die sich in seinen Mauern verbergen.",
            riva: "Riva-Promenade 🌊",
            rivaInfo:
              "Ein lebendiger Treffpunkt direkt am Meer – die Riva ist ideal zum Flanieren, Leute beobachten oder einfach einen Kaffee mit Aussicht zu genießen.",
            marjan: "Marjan-Hügel 🌿",
            marjanInfo:
              "Ein grünes Paradies mit Wanderwegen, atemberaubender Aussicht über die Stadt und versteckten Buchten – perfekt für Naturliebhaber.",
            bacvice: "Strand Bačvice 🏖",
            bacviceInfo:
              "Ein beliebter Stadtstrand, bekannt für seinen feinen Sand, das klare Wasser und das traditionelle Ballspiel „Picigin“.",
            mestrovic: "Mestrovic-Galerie 🎨",
            mestrovicInfo:
              "Ein Museum, das dem berühmten kroatischen Bildhauer Ivan Meštrović gewidmet ist, mit eindrucksvollen Kunstwerken und herrlichem Blick auf die Küste.",
            rogoznica:
              "Rogoznica: Ein verstecktes Juwel an der dalmatinischen Küste",
            rogoznicaInfo:
              "Zwischen Split und Šibenik gelegen, ist Rogoznica ein charmantes Küstenstädtchen, bekannt für seine unberührten Strände, kristallklares Wasser und entspannte mediterrane Atmosphäre. Im Gegensatz zu größeren Touristenzielen bietet Rogoznica einen ruhigen Rückzugsort mit natürlicher Schönheit, traditionellem dalmatinischen Flair und vielen Aktivitäten für Besucher.",
            rAttractions: "Top-Sehenswürdigkeiten in Rogoznica",
            marina: "Marina Frapa ⛵",
            marinaInfo:
              "Eine der schönsten Marinas an der Adria – das Herz des Nachtlebens von Rogoznica mit Restaurants, Bars und luxuriösen Annehmlichkeiten direkt am Wasser.",
            dragon: "Drachenaugensee (Zmajevo Oko) 🌊",
            dragonInfo:
              "Ein natürlicher Salzwassersee mit mysteriösen Legenden. Das Wasser ändert seine Farbe – perfekt zum Schwimmen und Klippenspringen.",
            oldTown: "Altstadt Rogoznica 🏡",
            oldTownInfo:
              "Spazieren Sie durch enge Gassen mit traditionellen Steinhäusern, Cafés und dalmatinischer Authentizität.",
            promenada: "Promenade & Strände 🏖",
            promenadaInfo:
              "Wunderschöne Küstenpromenade für romantische Spaziergänge, mit nahegelegenen Stränden wie Šepurina und Miline, ideal für Familien.",
            planka: "Kap Planka 🌅",
            plankaInfo:
              "Der südlichste Punkt von Rogoznica, bekannt für seine dramatischen Wellen und geschichtliche Bedeutung in alten Seefahrtsberichten.",
            dSibenik: "Entdecken Sie Šibenik: Die Kathedralenstadt",
            sibenik: "Šibenik 🏰",
            sibenikInfo:
              "Nur eine kurze Fahrt von der Villa Prgić entfernt liegt Šibenik, eine der besterhaltenen historischen Städte an der Adria. Die steinerne Altstadt steigt steil vom Hafen zu vier mittelalterlichen Festungen an, mit der UNESCO-gelisteten Kathedrale des Heiligen Jakobus im Herzen. Šibenik ist zudem das Tor zu den Kornaten-Inseln und zum Nationalpark Krka und damit ein perfekter Ausgangspunkt für Tagesausflüge.",
            sAttractions: "Top-Attraktionen in Šibenik",
            stJames: "Kathedrale des Heiligen Jakobus ⛪",
            stJamesInfo:
              "Ein UNESCO-Weltkulturerbe, vollständig aus Stein ohne Holzstützen errichtet – eine einzigartige ingenieurtechnische Leistung des 15. Jahrhunderts der einheimischen Architekten Juraj Dalmatinac und Nikola Firentinac.",
            stMichael: "Festung St. Michael 🏰",
            stMichaelInfo:
              "Hoch über der Altstadt gelegen, bietet diese mittelalterliche Festung einen weiten Blick über die Adria und die umliegenden Inseln und ist im Sommer Schauplatz von Open-Air-Konzerten.",
            stNicholas: "Festung St. Nikolaus 🌊",
            stNicholasInfo:
              "Diese UNESCO-gelistete Renaissance-Festung bewacht die enge Hafeneinfahrt, ist nur mit dem Boot erreichbar und bemerkenswert gut erhalten.",
            sibenikOldTown: "Altstadt von Šibenik 🏘",
            sibenikOldTownInfo:
              "Ein Labyrinth aus steilen Steintreppen, verborgenen Plätzen und jahrhundertealten Häusern, das sich vom Hafen bis zur Festung St. Michael hinaufzieht – eine der besterhaltenen mittelalterlichen Altstädte an der Adriaküste.",
            regionalHeading: "Jenseits der Küste",
            regionalSubheading:
              "Ein paar größere Tagesausflüge, geordnet nach Interessensgebiet.",
            krka: "Nationalpark Krka 💧",
            krkaInfo:
              "Berühmt für seine kaskadenartigen Wasserfälle, türkisfarbenen Becken und malerischen Wanderwege durch mediterranen Wald.",
            krkaType: "Nationalpark",
            klis: "Festung Klis 🏯",
            klisInfo:
              "Eine dramatische Festung auf einem Hügel mit jahrhundertelanger Militärgeschichte und weitem Blick über Split und das umliegende Tal.",
            klisType: "Historische Festung",
            biokovo: "Naturpark Biokovo ⛰️",
            biokovoInfo:
              "Das zweithöchste Gebirge Kroatiens erhebt sich dramatisch über der Makarska-Riviera. Die kurvenreiche Bergstraße führt zu Panoramawanderwegen und dem Biokovo Skywalk, einer gläsernen Aussichtsplattform über einem 1.200 Meter tiefen Abgrund.",
            biokovoType: "Berg- und Naturpark",
            travelInfo: "Reiseinformationen",
            byCar: "Mit dem Auto",
            bestTime: "Beste Zeit",
            minutesSuffix: "Minuten",
            morning: "Morgens",
            sunset: "Sonnenuntergang",
            afternoon: "Nachmittags",
            distanceToRogoznica: "Entfernung zu Rogoznica",
            distanceToSibenik: "Entfernung zu Šibenik",
            distanceToSplit: "Entfernung zu Split",
            nearestBeach: "Nächster Strand",
            airport: "Flughafen",
            thingsToDo: "Aktivitäten in der Umgebung",
            readyToExplore: "Bereit zum Entdecken?",
            bookCta:
              "Buchen Sie Ihren Aufenthalt bei uns und entdecken Sie all diese wunderbaren Orte",
            checkAvailability: "Verfügbarkeit prüfen",
            swimmingBeaches: "Schwimmen & Strände",
            swimmingBeachesCount: "15+ Strände",
            boatTours: "Bootstouren",
            boatToursCount: "Tägliche Ausflüge",
            freshSeafood: "Frische Meeresfrüchte",
            freshSeafoodCount: "20+ Restaurants",
            hikingTrails: "Wanderwege",
            hikingTrailsCount: "10+ Routen",
            photoSpots: "Fotospots",
            photoSpotsCount: "30+ Orte",
            localCafes: "Lokale Cafés",
            localCafesCount: "50+ Optionen",
            shipTourism: "Schiffs- & Bootstourismus",
            shipTourismCount: "Marinas & Ausflüge",
            activeTourism: "Aktivtourismus",
            activeTourismCount: "Radfahren, Tauchen & mehr",
          },
          impressum: {
            title: "Impressum",
            subtitle: "Rechtliche Angaben gemäß kroatischem Recht",
            operatorHeading: "Betreiber",
            contactHeading: "Kontakt",
            responsibleHeading: "Verantwortlich für den Inhalt",
            responsibleText: "Mirjana Prgić, unter der oben genannten Adresse.",
            disputeHeading: "Streitschlichtung",
            disputeText:
              "Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit. Wir sind nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen, sind jedoch dazu bereit.",
            liabilityHeading: "Haftung für Inhalte",
            liabilityText:
              "Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.",
            copyrightHeading: "Urheberrecht",
            copyrightText:
              "Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem kroatischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung von Mirjana Prgić.",
            jurisdictionHeading: "Zuständiges Gericht",
            jurisdictionText:
              "Für sämtliche Streitigkeiten aus dieser Website oder den angebotenen Leistungen ist das Gemeindegericht in Šibenik, Kroatien, zuständig.",
          },
          privacy: {
            title: "Datenschutzerklärung",
            updated: "Zuletzt aktualisiert: Juni 2025",
            controllerHeading: "1. Verantwortlicher",
            dataHeading: "2. Erhobene Daten",
            dataIntro: "Bei der Buchungsanfrage erheben wir folgende Daten:",
            dataItems: [
              "Vollständiger Name",
              "E-Mail-Adresse",
              "Telefonnummer (optional)",
              "Gewünschte Daten und Personenanzahl",
              "Etwaige freiwillige Nachricht",
            ],
            purposeHeading: "3. Zweck der Verarbeitung",
            purposeText:
              "Ihre Daten werden ausschließlich zur Beantwortung Ihrer Anfrage und – bei Buchungsabschluss – zur Verwaltung Ihrer Reservierung verwendet. Wir geben Ihre Daten nicht an Dritte weiter und nutzen sie nicht für automatisiertes Profiling.",
            legalHeading: "4. Rechtsgrundlage",
            legalText:
              "Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) bei Einreichung des Kontaktformulars sowie zur Erfüllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) bei einer Buchung.",
            retentionHeading: "5. Datenspeicherung",
            retentionText:
              "Anfragedaten werden bis zu 12 Monate gespeichert. Buchungsdaten werden 7 Jahre aufbewahrt, um kroatischen Buchhaltungs- und Steuervorschriften zu entsprechen.",
            rightsHeading: "6. Ihre Rechte",
            rightsIntro: "Nach der DSGVO haben Sie das Recht auf:",
            rightsItems: [
              "Auskunft über Ihre gespeicherten personenbezogenen Daten",
              "Berichtigung unrichtiger Daten",
              "Löschung Ihrer Daten",
              "Widerspruch gegen oder Einschränkung der Verarbeitung",
              "Beschwerde bei der kroatischen Datenschutzbehörde (AZOP)",
            ],
            rightsContact:
              "Zur Ausübung Ihrer Rechte kontaktieren Sie uns unter info@apartmani-prgic.hr.",
            cookiesHeading: "7. Cookies",
            cookiesText:
              "Diese Website verwendet nur technisch notwendige Cookies für die grundlegende Funktionalität. Es werden keine Tracking- oder Werbe-Cookies eingesetzt.",
          },
          terms: {
            title: "Allgemeine Geschäftsbedingungen",
            updated: "Zuletzt aktualisiert: Juni 2025",
            scopeHeading: "1. Geltungsbereich",
            scopeText:
              "Diese AGB regeln die Vermietung von Apartments in der Villa Prgić, Kanica 265, 22010 Kanica, Kroatien. Mit der Einreichung einer Buchungsanfrage oder der Bestätigung einer Reservierung stimmen Sie diesen Bedingungen zu.",
            reservationsHeading: "2. Reservierungen",
            reservationsText:
              "Eine Reservierung gilt erst als bestätigt, wenn Sie eine schriftliche Bestätigung von Villa Prgić erhalten haben und die vereinbarte Anzahlung eingegangen ist.",
            paymentHeading: "3. Zahlung",
            paymentText:
              "Eine Anzahlung von 30 % des Gesamtmietpreises ist zur Bestätigung der Reservierung erforderlich. Der Restbetrag ist spätestens 14 Tage vor Anreise fällig.",
            cancellationHeading: "4. Stornierungsbedingungen",
            cancellationItems: [
              "Stornierung mehr als 30 Tage vor Anreise: vollständige Rückerstattung der Anzahlung.",
              "Stornierung 15–30 Tage vor Anreise: 50 % der Anzahlung wird einbehalten.",
              "Stornierung weniger als 15 Tage vor Anreise: keine Rückerstattung.",
            ],
            cancellationNote:
              "Wir empfehlen dringend den Abschluss einer Reiseversicherung.",
            checkinHeading: "5. An- und Abreise",
            checkinText:
              "Check-in ab 15:00 Uhr, Check-out bis 10:00 Uhr. Früh-Check-in oder später Check-out kann nach Verfügbarkeit gegen Aufpreis vereinbart werden.",
            obligationsHeading: "6. Gästepflichten",
            obligationsItems: [
              "Gäste müssen das Objekt und sein Inventar sorgsam behandeln.",
              "Rauchen in den Apartments ist streng verboten.",
              "Ruhezeiten: 22:00–08:00 Uhr.",
              "Die Belegung darf die angegebene Kapazität nicht überschreiten.",
              "Haustiere sind ohne vorherige schriftliche Zustimmung nicht erlaubt.",
            ],
            liabilityHeading: "7. Haftung",
            liabilityText:
              "Villa Prgić haftet nicht für Verlust, Diebstahl oder Schäden am persönlichen Eigentum der Gäste. Gäste haften für während ihres Aufenthalts am Objekt verursachte Schäden.",
            governingHeading: "8. Anwendbares Recht",
            governingText:
              "Es gilt kroatisches Recht. Gerichtsstand ist Šibenik, Kroatien.",
            contactHeading: "9. Kontakt",
            contactText:
              "Bei Fragen wenden Sie sich an info@apartmani-prgic.hr oder +43 660 3106165.",
          },
          contact: {
            title: "Kontaktieren Sie uns",
            subtitle:
              "Wir helfen Ihnen gerne dabei, Ihren perfekten Kroatien-Urlaub zu planen. Schreiben Sie uns jederzeit!",
            phone: "Telefon",
            whatsapp: "WhatsApp",
            location: "Standort",
            quickResponse: "Schnelle Antwort",
            sendMessage: "Senden Sie uns eine Nachricht",
            formSubtitle:
              "Füllen Sie das Formular aus und wir melden uns so schnell wie möglich.",
            yourName: "Ihr Name",
            emailAddress: "E-Mail-Adresse",
            yourAddress: "Ihre Adresse",
            addressPlaceholder: "Straße, Stadt, Land",
            checkIn: "Anreisedatum",
            checkOut: "Abreisedatum",
            preferredApt: "Bevorzugtes Apartment",
            selectApt: "Apartment auswählen",
            apt1: "Apartment 1 – 2 Erwachsene + 2 Kinder",
            apt2: "Apartment 2 – 6 Gäste",
            apt3: "Apartment 3 – 2 Gäste",
            yourMessage: "Ihre Nachricht",
            messagePlaceholder:
              "Erzählen Sie uns von Ihren Reiseplänen, Sonderwünschen oder Fragen...",
            sending: "Wird gesendet...",
            sendBtn: "Nachricht senden",
            officeHours: "Öffnungszeiten",
            whenAvailable: "Wann wir erreichbar sind",
            monFri: "Montag – Freitag",
            saturday: "Samstag",
            sunday: "Sonntag",
            whatsappNote:
              "Wir antworten auf WhatsApp-Nachrichten innerhalb von 2 Stunden während der Öffnungszeiten.",
            findUs: "Finden Sie uns",
            getDirections: "Route anzeigen",
            connectWith: "Verbinden Sie sich mit uns",
            successMsg:
              "Nachricht erfolgreich gesendet! Wir melden uns innerhalb von 24 Stunden.",
            errorMsg:
              "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt.",
          },
          booking: {
            title: "Buchen Sie Ihren Aufenthalt",
            subtitle: "Füllen Sie Ihre Daten aus, um zu reservieren",
            checkIn: "Check-in",
            checkOut: "Check-out",
            totalNights: "Gesamte Nächte",
            night: "Nacht",
            nights: "Nächte",
            totalPrice: "Gesamtpreis",
            fullName: "Vollständiger Name",
            email: "E-Mail",
            phone: "Telefon",
            phoneNumberPlaceholder: "91 234 5678",
            address: "Adresse",
            streetPlaceholder: "Straße & Hausnummer",
            cityPlaceholder: "Stadt",
            postalCodePlaceholder: "Postleitzahl",
            countryPlaceholder: "Land",
            guestsLabel: "Anzahl der Gäste",
            guest: "Gast",
            guestsPlural: "Gäste",
            specialRequests: "Besondere Wünsche",
            specialRequestsPlaceholder: "Besondere Wünsche...",
            sending: "Wird gesendet...",
            sendRequest: "Anfrage senden",
            selectDates: "Daten auswählen",
            perNight: "/ Nacht",
            reviews: "Bewertungen",
            back: "Zurück",
            needHelp: "Brauchen Sie Hilfe?",
            aboutPlace: "Über diese Unterkunft",
            whatOffers: "Was diese Unterkunft bietet",
            freeWifi: "Kostenloses WLAN",
            pool: "Pool",
            poolHours: "Geöffnet 09:00–20:00",
            parking: "Parkplatz",
            coffee: "Kaffee",
            terrace: "Private Terrasse",
            locationCategory: "Lage",
            near: [
              "5 Min. zum Strand",
              "10 Min. nach Rogoznica",
              "45 Min. nach Split",
              "35 Min. zum Flughafen",
            ],
            guests: "Gäste",
            bedroom: "Schlafzimmer",
            bedrooms: "Schlafzimmer",
            validDatesError: "Bitte wählen Sie gültige An- und Abreisedaten",
            successMsg:
              "Buchungsanfrage erfolgreich gesendet! Wir melden uns innerhalb von 24 Stunden.",
            errorMsg:
              "Buchungsanfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
            noDataMsg: "Keine Apartmentdaten verfügbar",
            backToApts: "Zurück zu den Apartments",
          },
          houseRules: {
            title: "Hausordnung",
            accept: "Ich habe die Hausordnung gelesen und akzeptiere sie",
            view: "Hausordnung ansehen",
            close: "Schließen",
            required: "Bitte akzeptieren Sie die Hausordnung, um fortzufahren.",
            sections: [
              {
                heading: "Veranstaltungen & Gäste",
                text:
                  "Partys, Hochzeiten oder andere Veranstaltungen sind nicht erlaubt. Gemäß den Vorgaben des Vermieters dürfen nur die Personen, die die Unterkunft gebucht haben, über Nacht bleiben oder sich während Ihres Aufenthalts auf dem Grundstück aufhalten. Zusätzliche Gäste, Freunde usw. dürfen nicht übernachten oder zu Besuch kommen.",
              },
              {
                heading: "Verhalten & Lärm",
                text:
                  "Drogenkonsum und Prostitution werden nicht toleriert. Nacktheit ist nicht erlaubt. Das Filmen oder Aufnehmen von Erwachseneninhalten ist verboten. Laute Musik ist zu keiner Zeit erlaubt, ebenso wie Lärm, Tierimitationen oder ähnliche Geräusche. Wir behalten uns das Recht vor, Gäste, die sich unangemessen äußern, die Nachbarn stören oder gegen eine dieser Regeln verstoßen, ohne Rückerstattung und ohne Rückgabe der Kaution zum Verlassen der Unterkunft aufzufordern.",
              },
              {
                heading: "Pflege des Eigentums & Anmeldung",
                text:
                  "Bitte behandeln Sie unser Eigentum, die Geräte und die Einrichtung mit Respekt. Alle elektrischen Geräte (Klimaanlage, Fernseher usw.) und Lichter müssen ausgeschaltet werden, wenn Sie nicht zu Hause sind. Bevor Sie die Wohnung verlassen, schließen Sie bitte alle Türen und Fenster. Lärm ist zwischen 14 und 16 Uhr sowie zwischen 22 und 8 Uhr nicht erlaubt. Der Pool ist von 8 bis 20 Uhr geöffnet. Glas oder zerbrechliche Gegenstände sind in der Nähe des Pools nicht erlaubt. Gemäß kroatischem Recht muss jeder Gast zur Anmeldung einen Lichtbildausweis oder Reisepass vorlegen. Alle Einrichtungen und Geräte, innen und außen, werden auf eigene Verantwortung genutzt.",
              },
              {
                heading: "Haftung",
                text:
                  "Der Eigentümer haftet nicht für Verletzungen oder Schäden, die durch unsachgemäße Nutzung der Einrichtung oder Ausstattung entstehen. Die Wohnung liegt in einer ruhigen, friedlichen Umgebung; wir übernehmen jedoch keine Verantwortung für Lärm durch Bauarbeiten oder andere Aktivitäten in der Nachbarschaft.",
              },
              {
                heading: "Poolregeln",
                text:
                  "Folgendes ist strengstens verboten: Springen oder Planschen im Pool, ständiges Ein- und Aussteigen aus dem Pool, dauerhaftes Duschen unter der Außendusche, die Verwendung von Shampoo im Pool oder unter der Außendusche, das Betreten des Pools mit Sonnenschutzmitteln (auch wasserfesten), sowie das Laufenlassen der Klimaanlage oder anderer Geräte, wenn Sie sich nicht in der Wohnung befinden.",
              },
              {
                heading: "Grillnutzung",
                text:
                  "Der Grill darf zwischen 11 und 20 Uhr genutzt werden. Wer den Grill benutzt, ist verpflichtet, ihn unmittelbar danach zu reinigen.",
              },
              {
                heading: "Verstoß gegen die Regeln",
                text:
                  "Ein Verstoß gegen die Hausordnung führt zur Stornierung der Reservierung ohne Rückerstattung, da dies Ihre eigene Entscheidung wäre.",
              },
            ],
          },
          footer: {
            stayUpdated: "Bleiben Sie informiert",
            offerSubtitle: "Exklusive Angebote und Reisetipps erhalten",
            emailPlaceholder: "Ihre E-Mail-Adresse",
            subscribe: "Abonnieren",
            quickLinks: "Schnelllinks",
            contactUs: "Kontaktieren Sie uns",
            followUs: "Folgen Sie uns",
            legal: "Rechtliches",
            tagline: "Ihr Zuhause in Kroatien",
            description:
              "Erleben Sie die perfekte Mischung aus Komfort und kroatischem Küstencharme in unseren schönen Apartments in Kanica.",
            verified: "Verifiziert",
            since: "Seit 2022",
            madeWith: "Gemacht mit",
            inCroatia: "in Kroatien",
            language: "Sprache:",
            exploreRegion: "Region erkunden",
            subscribeSuccess: "Danke für Ihre Anmeldung!",
            invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
          },
        },
      },
      hr: {
        translation: {
          navigation: {
            home: "Početna",
            apartments: "Apartmani",
            region: "Regija",
            gallery: "Galerija",
            contact: "Kontakt",
            book: "Rezerviraj",
          },
          gallery: {
            heading: "Galerija",
            subheading:
              "Pogledajte izbliže Villu Prgić – okućnicu, tradicionalne večeri uz peku i blizinu plaža.",
            categories: {
              exterior: "Okućnica",
              peka: "Tradicionalna Peka",
              beach: "Plaža i more",
            },
          },
          hero: {
            part1: "Za vaš odmor iz snova",
            part2: "idealni smještaj",
            title: "Za vaš odmor iz snova",
            subtitle: "Udobni apartmani u Kanici, Hrvatska – korak od mora",
            exploreApartments: "Istraži apartmane",
            checkAvailability: "Provjeri dostupnost",
            highlights: {
              beach: "5 min do plaže",
              pool: "Privatni bazen",
              parking: "Besplatan parking",
              wifi: "Besplatan Wi-Fi",
              terrace: "Konoba i terasa s roštiljem",
            },
          },
          reviews: {
            heading: "Što kažu naši gosti",
            subheading: "Stvarne recenzije stvarnih gostiju",
            list: [
              {
                name: "Mladen Goreta",
                text: "Ugodno mjesto za provesti godišnji odmor, savršeno čista petica.",
              },
              {
                name: "Ivana Tanjga",
                text: "Čista petica, sve je savršeno!\nPreporučam 🤗",
              },
              {
                name: "Manuel Siegwart",
                text: "Bili smo tamo već dva puta. Toplo preporučujem. Mir i tišina su jednostavno neopisivi.\n\nApartmani i bazen su vrlo dobro održavani, što olakšava duži boravak. Mirjana također priprema fantastičan doručak. S njom je vrlo lako razgovarati i stvarno se divno brine o svemu. Puno ti hvala, draga Mirjana! Voljeli bismo se ponovno vratiti.",
              },
            ],
          },
          apartman: "Apartman",
          istrazi: "Istraži",
          cta: {
            part1: "Rezervirajte sada",
            part2: "vaš idealni",
            part3: "smještaj",
            dateA: "Puno ime",
            dateD: "Datum odlaska",
            sendI: "Pošalji upit",
          },
          hosts: {
            your: "Vaši",
            hosts: "Domaćini",
            anteInfo:
              "Ante je vaš ljubazan domaćin, strastven u dijeljenju ljepote svojih apartmana uz more. Kao lokalni zaljubljenik u ribolov, uvijek rado dijeli savjete ili priče o životu uz more. Ante je predan tome da vaš boravak bude ugodan i nezaboravan!",
            mirjanaInfo:
              "Mirjana je vaša gostoljubiva domaćica, koja se brine da svaki detalj njezinih apartmana uz more odiše toplinom i udobnošću. Voli upoznavati nove ljude i ponosna je što stvara opuštajuće utočište za svoje goste. S Mirjanom ćete se osjećati kao kod kuće uz more!",
          },
          apartments: {
            welcome: "Dobrodošli",
            welcomeInfo:
              "Naša šarmantna kuća nudi tri udobna apartmana, svaki pažljivo dizajniran da se osjećate kao kod kuće. Bilo da tražite jednosobno utočište ili više prostora za dijeljenje, pronaći ćete apartman koji odgovara vašim potrebama.",
            a1Info:
              "Apartman sa jednom spavaćom sobom za dvoje odraslih i dvoje djece (do 12 godina).",
            a2Info: "Apartman sa 3 spavaće sobe za šest osoba",
            a3Info: "Apartman sa jednom spavaćom sobom za dvoje ljudi",
            a1BedConfig: "1 krevet (2 × 1,80 m) + 1 kauč na razvlačenje",
            a2BedConfig: "3 kreveta (svaki 2 × 1,80 m)",
            a3BedConfig: "1 krevet (2 × 1,60 m)",
            from: "Od",
            availableNow: "Dostupno sada",
            viewDetails: "Pogledaj detalje",
            searchPlaceholder: "Pretraži apartmane...",
            sortFeatured: "Istaknuto",
            sortPriceLow: "Cijena: Rastuće",
            sortPriceHigh: "Cijena: Padajuće",
            countLabel: "apartmana dostupno",
            aboutDesc:
              "Ovaj prekrasan apartman nudi savršenu kombinaciju udobnosti i hrvatskog obalnog šarma. Smješten u mirnom selu Kanica, samo nekoliko minuta od netaknutih plaža i šarmantnog gradića Rogoznice.",
            details: {
              nearby: "U blizini",
              near: [
                "Nacionalni park Krka",
                "Glorijet maršala Marmonta",
                "Kula sv. Marka",
                "Park Malarija",
                "Kula Kamerlengo",
                "Park Fortin",
              ],
              bath: "Kupaonica",
              bathroom: [
                "Toaletni papir",
                "Ručnici",
                "Tuš kabina",
                "Vlastita kupaonica",
                "WC",
                "Besplatni toaletni pribor",
                "Sušilo za kosu",
              ],
              wifi: "Wifi je dostupan i besplatan na cijelom imanju",
              bedroom: "Spavaća soba",
              bedroomInfo: ["Posteljina", "Ormar"],
              kitchen: "Kuhinja",
              kitchenInfo: [
                "Kuhinjski stol",
                "Aparat za kavu",
                "Sredstvo za čišćenje",
                "Toster",
                "Ploča za kuhanje",
                "Pećnica",
                "Kuhinjski pribor",
                "Kuhalo za vodu",
                "Perilica posuđa",
                "Mikrovalna pećnica",
                "Hladnjak",
              ],
            },
          },

          region: {
            heading: "Otkrijte Hrvatsku",
            heroSubtitle:
              "Od povijesnog Splita do šarmantne Rogoznice, otkrijte blago dalmatinske obale",
            dSplit: "Otkrijte Split: Srce Dalmacije",
            splitInfo:
              "Smješten na zadivljujućoj dalmatinskoj obali, Split je grad u kojem se drevna povijest susreće s modernim mediteranskim životom. Kao drugi najveći grad u Hrvatskoj, nudi savršen spoj kulture, povijesti i živahnog obalnog šarma. S povijesnom jezgrom pod zaštitom UNESCO-a, kristalno čistim Jadranskim morem i živopisnom atmosferom, Split je destinacija koju morate posjetiti.",
            attractions: "Najpoznatije atrakcije u Splitu",
            dPalace: "Dioklecijanova palača 🏛",
            dPalaceInfo:
              "Središte Splita čini Dioklecijanova palača, izgrađena u 4. stoljeću od strane rimskog cara Dioklecijana. Danas ovaj golemi antički kompleks čini srce stare gradske jezgre, s uskim uličicama, šarmantnim kafićima i povijesnim znamenitostima skrivenim unutar zidina.",
            riva: "Riva – gradska šetnica 🌊",
            rivaInfo:
              "Živahno mjesto uz more idealno za šetnju, kavu i promatranje prolaznika uz predivan pogled na more.",
            marjan: "Brdo Marjan 🌿",
            marjanInfo:
              "Zeleni raj s brojnim stazama za šetnju i biciklizam te nevjerojatnim pogledom na grad i more – omiljeno mjesto za bijeg u prirodu.",
            bacvice: "Plaža Bačvice 🏖",
            bacviceInfo:
              "Najpoznatija gradska plaža s plićakom i finim pijeskom, savršena za kupanje i igru „picigin“.",
            mestrovic: "Galerija Meštrović 🎨",
            mestrovicInfo:
              "Muzej posvećen slavnom hrvatskom kiparu Ivanu Meštroviću, s impresivnim djelima i pogledom na more.",
            rogoznica: "Rogoznica: Skriveni dragulj Dalmacije",
            rogoznicaInfo:
              "Smještena između Splita i Šibenika, Rogoznica je šarmantni obalni gradić poznat po netaknutim plažama, kristalno čistom moru i opuštenoj mediteranskoj atmosferi. Za razliku od većih turističkih središta, Rogoznica nudi mirno utočište s prirodnim ljepotama, tradicionalnim dalmatinskim ugođajem i mnoštvom aktivnosti za posjetitelje.",
            rAttractions: "Najpoznatije atrakcije u Rogoznici",
            marina: "Marina Frapa ⛵",
            marinaInfo:
              "Jedna od najljepših marina na Jadranu – središte društvenog i noćnog života Rogoznice, s restoranima, barovima i luksuznim sadržajima.",
            dragon: "Zmajevo Oko 🌊",
            dragonInfo:
              "Prirodno slano jezero okruženo stijenama, puno legendi. Voda mijenja boju, a jezero je popularno za kupanje i skakanje.",
            oldTown: "Stari grad Rogoznica 🏡",
            oldTownInfo:
              "Šetnja kamenim ulicama starog grada otkriva šarmantne kuće, kafiće i autentičan dalmatinski duh.",
            promenada: "Šetnica i plaže 🏖",
            promenadaInfo:
              "Prekrasna šetnica uz more idealna za zalaske sunca. U blizini se nalaze plaže poput Šepurine i Miline, poznate po kristalno čistom moru.",
            planka: "Rt Planka 🌅",
            plankaInfo:
              "Najjužnija točka Rogoznice, gdje se susreću vjetrovi i morski struje. Mjesto s bogatom pomorskom poviješću i spektakularnim pogledima.",
            dSibenik: "Otkrijte Šibenik: Grad katedrale",
            sibenik: "Šibenik 🏰",
            sibenikInfo:
              "Samo kratku vožnju od Ville Prgić udaljen je Šibenik, jedan od najbolje očuvanih povijesnih gradova na Jadranu. Kamena starogradska jezgra penje se od luke do četiri srednjovjekovne utvrde, a u njezinu srcu stoji katedrala sv. Jakova, upisana na UNESCO-ov popis. Šibenik je i vrata prema Kornatima i Nacionalnom parku Krka, pa je idealna baza za jednodnevne izlete.",
            sAttractions: "Top atrakcije u Šibeniku",
            stJames: "Katedrala sv. Jakova ⛪",
            stJamesInfo:
              "Spomenik svjetske baštine UNESCO-a, u cijelosti izgrađen od kamena bez drvenih potpora – jedinstveno inženjersko postignuće 15. stoljeća domaćih graditelja Jurja Dalmatinca i Nikole Firentinca.",
            stMichael: "Utvrda sv. Mihovila 🏰",
            stMichaelInfo:
              "Utvrda iznad starog grada nudi pogled na Jadran i okolne otoke, a ljeti je domaćin koncerata na otvorenom.",
            stNicholas: "Utvrda sv. Nikole 🌊",
            stNicholasInfo:
              "Ova renesansna utvrda pod UNESCO-ovom zaštitom čuva uski ulaz u luku, dostupna je samo brodom i iznimno je dobro očuvana.",
            sibenikOldTown: "Stari grad Šibenik 🏘",
            sibenikOldTownInfo:
              "Labirint uzbrdnih kamenih stubišta, skrivenih trgova i stoljetnih kuća koje se penju od luke do utvrde sv. Mihovila – jedna od najbolje očuvanih srednjovjekovnih starih gradskih jezgri na Jadranu.",
            regionalHeading: "Izvan obale",
            regionalSubheading:
              "Nekoliko većih izleta, podijeljenih prema vrsti doživljaja.",
            krka: "Nacionalni park Krka 💧",
            krkaInfo:
              "Poznat po svojim slapovima, tirkiznim jezercima i slikovitim pješačkim stazama kroz mediteransku šumu.",
            krkaType: "Nacionalni park",
            klis: "Klis tvrđava 🏯",
            klisInfo:
              "Impresivna utvrda na brdu s dugom vojnom povijesti i širokim pogledom na Split i okolnu dolinu.",
            klisType: "Povijesna utvrda",
            biokovo: "Park prirode Biokovo ⛰️",
            biokovoInfo:
              "Druga najviša gorska skupina u Hrvatskoj uzdiže se dramatično iznad Makarske rivijere. Serpentinska planinska cesta vodi do panoramskih pješačkih staza i Biokovo Skywalka, staklene vidikovačke platforme iznad ponora od 1.200 metara.",
            biokovoType: "Planina i prirodni park",
            travelInfo: "Informacije o putovanju",
            byCar: "Automobilom",
            bestTime: "Najbolje vrijeme",
            minutesSuffix: "minuta",
            morning: "Ujutro",
            sunset: "Zalazak sunca",
            afternoon: "Popodne",
            distanceToRogoznica: "Udaljenost do Rogoznice",
            distanceToSibenik: "Udaljenost do Šibenika",
            distanceToSplit: "Udaljenost do Splita",
            nearestBeach: "Najbliža plaža",
            airport: "Zračna luka",
            thingsToDo: "Aktivnosti u okolici",
            readyToExplore: "Spremni za istraživanje?",
            bookCta:
              "Rezervirajte boravak kod nas i otkrijte sva ova prekrasna mjesta",
            checkAvailability: "Provjeri dostupnost",
            swimmingBeaches: "Plivanje i plaže",
            swimmingBeachesCount: "15+ plaža",
            boatTours: "Izleti brodom",
            boatToursCount: "Dnevni izleti",
            freshSeafood: "Svježi plodovi mora",
            freshSeafoodCount: "20+ restorana",
            hikingTrails: "Pješačke staze",
            hikingTrailsCount: "10+ staza",
            photoSpots: "Fotogenične lokacije",
            photoSpotsCount: "30+ lokacija",
            localCafes: "Lokalni kafići",
            localCafesCount: "50+ opcija",
            shipTourism: "Brodski i nautički turizam",
            shipTourismCount: "Marine i izleti",
            activeTourism: "Aktivni turizam",
            activeTourismCount: "Biciklizam, ronjenje i više",
          },
          impressum: {
            title: "Impressum",
            subtitle: "Pravne napomene sukladno hrvatskom pravu",
            operatorHeading: "Operator",
            contactHeading: "Kontakt",
            responsibleHeading: "Odgovoran za sadržaj",
            responsibleText: "Mirjana Prgić, na gornjoj adresi.",
            disputeHeading: "Rješavanje sporova",
            disputeText:
              "Europska komisija pruža platformu za online rješavanje sporova. Nismo obvezni sudjelovati u postupku rješavanja sporova pred potrošačkim arbitražnim tijelom, ali smo na to voljni.",
            liabilityHeading: "Odgovornost za sadržaj",
            liabilityText:
              "Sadržaj ove stranice izrađen je s najvećom pažnjom. Ne možemo jamčiti točnost, potpunost ni ažurnost informacija.",
            copyrightHeading: "Autorska prava",
            copyrightText:
              "Svi sadržaji i radovi na ovoj web-stranici podliježu hrvatskom autorskom pravu. Reprodukcija, obrada, distribucija ili bilo koji oblik komercijalizacije materijala izvan okvira autorskog prava zahtijeva prethodnu pisanu suglasnost Mirjane Prgić.",
            jurisdictionHeading: "Nadležni sud",
            jurisdictionText:
              "Za sve sporove koji proizlaze iz ove web-stranice ili usluga koje se nude nadležan je Općinski sud u Šibeniku.",
          },
          privacy: {
            title: "Politika privatnosti",
            updated: "Zadnje ažuriranje: lipanj 2025.",
            controllerHeading: "1. Voditelj obrade",
            dataHeading: "2. Podaci koje prikupljamo",
            dataIntro: "Kada pošaljete upit za rezervaciju, prikupljamo:",
            dataItems: [
              "Puno ime",
              "Adresa e-pošte",
              "Broj telefona (neobavezno)",
              "Željeni datumi i broj gostiju",
              "Poruka koju dobrovoljno uključite",
            ],
            purposeHeading: "3. Svrha obrade",
            purposeText:
              "Vaši podaci koriste se isključivo za odgovor na vaš upit i, ako dođe do rezervacije, za upravljanje njome. Ne koristimo vaše podatke za automatizirano profiliranje niti ih prodajemo trećim stranama.",
            legalHeading: "4. Pravna osnova",
            legalText:
              "Obrada se temelji na vašoj suglasnosti (čl. 6. st. 1. t. a) OUZP-a) pri slanju kontakt-obrasca te na izvršavanju ugovora (čl. 6. st. 1. t. b) OUZP-a) pri izvršenoj rezervaciji.",
            retentionHeading: "5. Čuvanje podataka",
            retentionText:
              "Podaci o upitima čuvaju se do 12 mjeseci. Podaci vezani uz rezervacije čuvaju se 7 godina sukladno hrvatskim računovodstvenim i poreznim propisima.",
            rightsHeading: "6. Vaša prava",
            rightsIntro: "Sukladno OUZP-u imate pravo na:",
            rightsItems: [
              "Pristup osobnim podacima koje o vama čuvamo",
              "Ispravak netočnih podataka",
              "Brisanje vaših podataka",
              "Prigovor ili ograničenje obrade",
              "Pritužbu Agenciji za zaštitu osobnih podataka (AZOP)",
            ],
            rightsContact:
              "Za ostvarivanje prava kontaktirajte nas na info@apartmani-prgic.hr.",
            cookiesHeading: "7. Kolačići",
            cookiesText:
              "Ova web-stranica koristi isključivo tehnički neophodne kolačiće za osnovnu funkcionalnost. Ne koristimo kolačiće za praćenje ni oglašavanje.",
          },
          terms: {
            title: "Uvjeti korištenja",
            updated: "Zadnje ažuriranje: lipanj 2025.",
            scopeHeading: "1. Primjena",
            scopeText:
              "Ovi uvjeti uređuju iznajmljivanje apartmana u Villa Prgić, Kanica 265, 22010 Kanica, Hrvatska. Slanjem upita za rezervaciju ili potvrdom rezervacije prihvaćate ove uvjete.",
            reservationsHeading: "2. Rezervacije",
            reservationsText:
              "Rezervacija se smatra potvrđenom tek po primitku pisane potvrde od Villa Prgić i uplaćenog dogovorenog predujma.",
            paymentHeading: "3. Plaćanje",
            paymentText:
              "Za potvrdu rezervacije potreban je predujam od 30 % ukupne cijene najma. Preostali iznos dospijeva najkasnije 14 dana prije dolaska.",
            cancellationHeading: "4. Uvjeti otkazivanja",
            cancellationItems: [
              "Otkazivanje više od 30 dana prije dolaska: povrat cjelokupnog predujma.",
              "Otkazivanje 15–30 dana prije dolaska: zadržava se 50 % predujma.",
              "Otkazivanje manje od 15 dana prije dolaska: bez povrata.",
            ],
            cancellationNote: "Toplo preporučujemo putno osiguranje.",
            checkinHeading: "5. Prijava i odjava",
            checkinText:
              "Prijava od 15:00, odjava do 10:00. Ranija prijava ili kasnija odjava mogu se dogovoriti uz doplatu, ovisno o dostupnosti.",
            obligationsHeading: "6. Obveze gostiju",
            obligationsItems: [
              "Gosti moraju pažljivo koristiti nekretninu i njezin inventar.",
              "Pušenje unutar apartmana strogo je zabranjeno.",
              "Vremena tišine: 22:00–08:00.",
              "Broj gostiju ne smije prelaziti navedeni kapacitet apartmana.",
              "Kućni ljubimci nisu dopušteni bez prethodne pisane suglasnosti.",
            ],
            liabilityHeading: "7. Odgovornost",
            liabilityText:
              "Villa Prgić ne odgovara za gubitak, krađu ili oštećenje osobne imovine gostiju. Gosti odgovaraju za štete nastale na nekretnini tijekom boravka.",
            governingHeading: "8. Mjerodavno pravo",
            governingText:
              "Primjenjuje se pravo Republike Hrvatske. Nadležan je sud u Šibeniku.",
            contactHeading: "9. Kontakt",
            contactText:
              "Za pitanja kontaktirajte nas na info@apartmani-prgic.hr ili +43 660 3106165.",
          },
          contact: {
            title: "Kontaktirajte nas",
            subtitle:
              "Ovdje smo da vam pomognemo planirati savršen odmor u Hrvatskoj. Javite nam se u bilo kojem trenutku!",
            phone: "Telefon",
            whatsapp: "WhatsApp",
            location: "Lokacija",
            quickResponse: "Brzi odgovor",
            sendMessage: "Pošaljite nam poruku",
            formSubtitle:
              "Ispunite obrazac i javit ćemo vam se što je prije moguće.",
            yourName: "Vaše ime",
            emailAddress: "Adresa e-pošte",
            yourAddress: "Vaša adresa",
            addressPlaceholder: "Ulica, grad, država",
            checkIn: "Datum prijave",
            checkOut: "Datum odjave",
            preferredApt: "Željeni apartman",
            selectApt: "Odaberite apartman",
            apt1: "Apartman 1 – 2 odrasle osobe + 2 djece",
            apt2: "Apartman 2 – 6 gostiju",
            apt3: "Apartman 3 – 2 gosta",
            yourMessage: "Vaša poruka",
            messagePlaceholder:
              "Opišite nam svoje planove, posebne zahtjeve ili pitanja...",
            sending: "Slanje...",
            sendBtn: "Pošalji poruku",
            officeHours: "Radno vrijeme",
            whenAvailable: "Kada smo dostupni",
            monFri: "Ponedjeljak – Petak",
            saturday: "Subota",
            sunday: "Nedjelja",
            whatsappNote:
              "Odgovaramo na WhatsApp poruke unutar 2 sata za vrijeme radnog vremena.",
            findUs: "Pronađite nas",
            getDirections: "Prikaži put",
            connectWith: "Povežite se s nama",
            successMsg:
              "Poruka uspješno poslana! Javit ćemo vam se unutar 24 sata.",
            errorMsg:
              "Nešto je pošlo po krivu. Pokušajte ponovo ili nam se obratite izravno.",
          },
          booking: {
            title: "Rezervirajte boravak",
            subtitle: "Ispunite podatke za rezervaciju",
            checkIn: "Prijava",
            checkOut: "Odjava",
            totalNights: "Ukupno noći",
            night: "noć",
            nights: "noći",
            totalPrice: "Ukupna cijena",
            fullName: "Puno ime",
            email: "E-pošta",
            phone: "Telefon",
            phoneNumberPlaceholder: "91 234 5678",
            address: "Adresa",
            streetPlaceholder: "Ulica i kućni broj",
            cityPlaceholder: "Grad",
            postalCodePlaceholder: "Poštanski broj",
            countryPlaceholder: "Država",
            guestsLabel: "Broj gostiju",
            guest: "gost",
            guestsPlural: "gostiju",
            specialRequests: "Posebni zahtjevi",
            specialRequestsPlaceholder: "Posebni zahtjevi...",
            sending: "Slanje...",
            sendRequest: "Pošalji zahtjev",
            selectDates: "Odaberite datume",
            perNight: "/ noć",
            reviews: "recenzija",
            back: "Natrag",
            needHelp: "Trebate pomoć?",
            aboutPlace: "O ovom smještaju",
            whatOffers: "Što nudi ovaj smještaj",
            freeWifi: "Besplatan WiFi",
            pool: "Bazen",
            poolHours: "Otvoreno 09:00–20:00",
            parking: "Parking",
            coffee: "Kava",
            terrace: "Privatna terasa",
            locationCategory: "Lokacija",
            near: [
              "5 min do plaže",
              "10 min do Rogoznice",
              "45 min do Splita",
              "35 min do aerodroma",
            ],
            guests: "gostiju",
            bedroom: "spavaća soba",
            bedrooms: "spavaće sobe",
            validDatesError:
              "Molimo odaberite ispravne datume prijave i odjave",
            successMsg:
              "Zahtjev za rezervaciju uspješno poslan! Javit ćemo vam se unutar 24 sata.",
            errorMsg: "Slanje zahtjeva nije uspjelo. Pokušajte ponovo.",
            noDataMsg: "Nema dostupnih podataka o apartmanu",
            backToApts: "Povratak na apartmane",
          },
          houseRules: {
            title: "Kućni red",
            accept: "Pročitao/la sam i prihvaćam Kućni red",
            view: "Pogledaj kućni red",
            close: "Zatvori",
            required: "Molimo prihvatite kućni red za nastavak.",
            sections: [
              {
                heading: "Događaji i gosti",
                text:
                  "Zabave, vjenčanja i druga događanja nisu dopušteni. Sukladno pravilima vlasnika, u smještaju tijekom noći ili na posjedu tijekom vašeg boravka ne može ostati više gostiju od broja prijavljenog prilikom rezervacije. Dodatni gosti, prijatelji i slično ne mogu ostati preko noći niti posjećivati smještaj.",
              },
              {
                heading: "Ponašanje i buka",
                text:
                  "Konzumacija droga i prostitucija se ne toleriraju. Golotinja nije dopuštena. Snimanje ili fotografiranje sadržaja za odrasle nije dopušteno. Glasna glazba nije dopuštena u bilo kojem trenutku, kao ni buka, imitiranje životinjskih zvukova ili slični zvukovi. Zadržavamo pravo zatražiti od gosta koji koristi uvredljiv jezik, remeti mir susjeda ili krši bilo koje od ovih pravila da napusti smještaj bez povrata novca i bez povrata pologa.",
              },
              {
                heading: "Briga o imovini i prijava",
                text:
                  "Molimo da s poštovanjem postupate s našom imovinom, opremom i namještajem. Svi električni uređaji (klima uređaj, TV itd.) i svjetla moraju biti isključeni kada niste u apartmanu. Prije napuštanja apartmana, molimo zatvorite sva vrata i prozore. Buka nije dopuštena između 14 i 16 sati te između 22 i 8 sati. Bazen je otvoren od 8 do 20 sati. Staklo ili lomljivi predmeti nisu dopušteni u blizini bazena. Sukladno hrvatskom zakonu, svaki gost mora predočiti osobnu iskaznicu ili putovnicu radi prijave. Svi sadržaji i oprema, unutar i izvan apartmana, koriste se na vlastitu odgovornost.",
              },
              {
                heading: "Odgovornost",
                text:
                  "Vlasnik ne odgovara za bilo kakvu ozljedu ili štetu nastalu neispravnim korištenjem sadržaja ili opreme apartmana. Apartman se nalazi u mirnom, tihom susjedstvu; međutim, ne odgovaramo za buku uzrokovanu građevinskim radovima ili drugim aktivnostima u okolici.",
              },
              {
                heading: "Pravila bazena",
                text:
                  "Strogo je zabranjeno: skakanje ili prskanje u bazenu, ponovljeno izlaženje i ulaženje u bazen, dugotrajno tuširanje u vanjskoj tuš kabini, korištenje šampona u bazenu ili vanjskoj tuš kabini, ulazak u bazen s nanesenom zaštitom od sunca (uključujući vodootporne proizvode) te ostavljanje klima uređaja ili drugih uređaja uključenim kada niste u apartmanu.",
              },
              {
                heading: "Korištenje grila",
                text:
                  "Gril se može koristiti između 11 i 20 sati. Svatko tko koristi gril dužan je odmah ga očistiti nakon upotrebe.",
              },
              {
                heading: "Kršenje pravila",
                text:
                  "Kršenje kućnog reda rezultirat će otkazivanjem rezervacije bez povrata novca, jer bi to bila vaša vlastita odluka.",
              },
            ],
          },
          footer: {
            stayUpdated: "Ostanite informirani",
            offerSubtitle: "Dobijte ekskluzivne ponude i putničke savjete",
            emailPlaceholder: "Vaša adresa e-pošte",
            subscribe: "Pretplati se",
            quickLinks: "Brze veze",
            contactUs: "Kontaktirajte nas",
            followUs: "Pratite nas",
            legal: "Pravne informacije",
            tagline: "Vaš dom u Hrvatskoj",
            description:
              "Doživite savršenu kombinaciju udobnosti i hrvatskog obalnog šarma u našim prekrasnim apartmanima u Kanici.",
            verified: "Verificirano",
            since: "Od 2022.",
            madeWith: "Napravljeno s",
            inCroatia: "u Hrvatskoj",
            language: "Jezik:",
            exploreRegion: "Istraži regiju",
            subscribeSuccess: "Hvala na pretplati!",
            invalidEmail: "Unesite valjanu adresu e-pošte.",
          },
        },
      },
    },
  });

export default i18n;
