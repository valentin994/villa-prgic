// pages/Admin.tsx
//
// Login, logout, and price updates all hit the Rust admin API, which uses
// tower_sessions to set an auth cookie on login.
import { useEffect, useState } from "react";
import apartmentData from "../data/aparment_data.json";
import { adminLogin, adminLogout } from "../../api/_lib/adminAuth";
import { getApartments, updateApartment } from "../../api/_lib/apartments";
import { API_BASE_URL } from "../../api/_lib/config";
import { getGoogleCalendars, type GoogleCalendar } from "../../api/_lib/google";
import {
  createReservation,
  deleteReservation,
  getReservations,
  updateReservationStatus,
  type CreateReservationPayload,
  type Paginated,
  type Reservation,
  type ReservationStatus,
} from "../../api/_lib/reservations";
import { Check, X, Trash2 } from "lucide-react";
import { countryCodes } from "../data/countryCodes";
import { joinAddress, joinPhone } from "../utils/contactFields";
import { formatDate } from "../utils/formatDate";
import PhoneCountrySelect from "../Components/PhoneCountrySelect";
import CountrySelect from "../Components/CountrySelect";

const RESERVATIONS_PAGE_LIMIT = 50;

const SESSION_KEY = "admin_unlocked";

interface PriceOverrides {
  [link: string]: number;
}

const APARTMENT_NAMES: Record<number, string> = apartmentData.reduce(
  (acc, apt) => {
    acc[Number(apt.link.replace("apartment_", ""))] = apt.name;
    return acc;
  },
  {} as Record<number, string>
);

const STATUS_LABELS: Record<ReservationStatus, string> = {
  pending: "Na čekanju",
  accepted: "Prihvaćeno",
  confirmed: "Potvrđeno",
  canceled: "Otkazano",
};

const STATUS_STYLES: Record<ReservationStatus, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-blue-100 text-blue-800",
  confirmed: "bg-green-100 text-green-800",
  canceled: "bg-red-100 text-red-800",
};

type AdminTab = "overview" | "pricing" | "reservations";

const ADMIN_TABS: { id: AdminTab; label: string }[] = [
  { id: "overview", label: "Pregled" },
  { id: "pricing", label: "Apartmani" },
  { id: "reservations", label: "Rezervacije" },
];

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    </div>
  );
}

const GOOGLE_AUTHORIZE_URL = `${API_BASE_URL}/admin/google/authorize`;

function GoogleCalendarCard() {
  const [calendars, setCalendars] = useState<GoogleCalendar[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // null = still checking, true/false = known connection status
  const [connected, setConnected] = useState<boolean | null>(null);

  useEffect(() => {
    getGoogleCalendars()
      .then(() => setConnected(true))
      .catch(() => setConnected(false));
  }, []);

  const handleConnect = () => {
    // Full top-level navigation (new tab), not fetch: the admin session
    // cookie rides along automatically, and Google's OAuth consent screen
    // needs a real page, not an XHR/fetch target.
    window.open(GOOGLE_AUTHORIZE_URL, "_blank", "noopener,noreferrer");
  };

  const handleListCalendars = () => {
    setLoading(true);
    setError(null);
    getGoogleCalendars()
      .then((cals) => {
        setCalendars(cals);
        setConnected(true);
      })
      .catch(() => {
        setError(
          "Nije moguće dohvatiti kalendare. Provjerite je li Google račun povezan."
        );
        setConnected(false);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mt-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="font-semibold text-gray-900">Google kalendar</p>
          <p className="text-sm text-gray-500">
            Povežite Google Kalendar za sinkronizaciju dostupnosti.
          </p>
          {connected === true && (
            <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
              <Check className="w-4 h-4" /> Google kalendar je povezan
            </p>
          )}
          {connected === false && (
            <p className="text-sm text-gray-400 mt-1">
              Google kalendar nije povezan.
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleConnect}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm whitespace-nowrap"
          >
            Poveži Google kalendar
          </button>
          <button
            onClick={handleListCalendars}
            disabled={loading}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm whitespace-nowrap disabled:opacity-60"
          >
            {loading ? "Dohvaćanje..." : "Prikaži kalendare"}
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

      {calendars && (
        <ul className="mt-4 divide-y border-t">
          {calendars.length === 0 && (
            <li className="py-3 text-sm text-gray-500">
              Nema dostupnih kalendara.
            </li>
          )}
          {calendars.map((cal) => (
            <li key={cal.id} className="py-3">
              <p className="text-sm font-medium text-gray-900">
                {cal.summary}
              </p>
              <p className="text-xs text-gray-500">{cal.id}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function OverviewPanel() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getReservations({ page: 1, limit: RESERVATIONS_PAGE_LIMIT })
      .then((result) => {
        setReservations(result.data);
        setTotal(result.total);
      })
      .catch(() => setError("Nije moguće dohvatiti podatke."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-sm text-gray-500">Učitavanje...</p>;
  if (error) return <p className="text-sm text-red-600">{error}</p>;

  const pending = reservations.filter((r) => r.status === "pending").length;
  const confirmed = reservations.filter(
    (r) => r.status === "confirmed" || r.status === "accepted"
  ).length;
  const revenue = reservations
    .filter((r) => r.status === "confirmed" || r.status === "accepted")
    .reduce((sum, r) => sum + r.price, 0);

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Ukupno rezervacija" value={String(total)} />
        <StatCard label="Na čekanju" value={String(pending)} />
        <StatCard label="Potvrđeno" value={String(confirmed)} />
        <StatCard label="Očekivani prihod" value={`${revenue} €`} />
      </div>
      {total > reservations.length && (
        <p className="text-xs text-gray-400 mt-2">
          Status i prihod se računaju na temelju posljednjih{" "}
          {reservations.length} od {total} rezervacija.
        </p>
      )}
      <p className="text-sm text-gray-500 mt-6">
        Detaljnija analitika (zauzetost, prihod po apartmanu, trendovi) dolazi
        uskoro.
      </p>
      <GoogleCalendarCard />
    </div>
  );
}

const NO_CALENDAR = "";

function PricingPanel() {
  const [prices, setPrices] = useState<PriceOverrides>({});
  const [savedPrices, setSavedPrices] = useState<PriceOverrides>({});
  const [calendarIds, setCalendarIds] = useState<Record<string, string>>({});
  const [savedCalendarIds, setSavedCalendarIds] = useState<
    Record<string, string>
  >({});
  const [calendars, setCalendars] = useState<GoogleCalendar[] | null>(null);
  const [calendarsError, setCalendarsError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failedNames, setFailedNames] = useState<string[]>([]);

  useEffect(() => {
    const fallback: PriceOverrides = {};
    apartmentData.forEach((apt) => {
      fallback[apt.link] = apt.price;
    });
    setPrices(fallback);
    setSavedPrices(fallback);

    getApartments()
      .then((apartments) => {
        const byId = new Map(apartments.map((apt) => [apt.id, apt]));
        const liveCalendars: Record<string, string> = {};
        const live: PriceOverrides = { ...fallback };
        apartmentData.forEach((apt) => {
          const id = Number(apt.link.replace("apartment_", ""));
          const match = byId.get(id);
          if (match) {
            live[apt.link] = match.price;
            liveCalendars[apt.link] = match.calendar_id ?? NO_CALENDAR;
          }
        });
        setPrices(live);
        setSavedPrices(live);
        setCalendarIds(liveCalendars);
        setSavedCalendarIds(liveCalendars);
      })
      .catch(() => {
        // Keep the static fallback prices if the backend is unreachable.
      });

    getGoogleCalendars()
      .then(setCalendars)
      .catch(() =>
        setCalendarsError(
          "Nije moguće dohvatiti kalendare. Provjerite je li Google račun povezan."
        )
      );
  }, []);

  const handlePriceChange = (link: string, value: string) => {
    setPrices((prev) => ({ ...prev, [link]: Number(value) }));
    setSaved(false);
  };

  const handleCalendarChange = (link: string, value: string) => {
    setCalendarIds((prev) => ({ ...prev, [link]: value }));
    setSaved(false);
  };

  const handleSaveAll = async () => {
    const changed = apartmentData.filter(
      (apt) =>
        prices[apt.link] !== savedPrices[apt.link] ||
        (calendarIds[apt.link] ?? NO_CALENDAR) !==
          (savedCalendarIds[apt.link] ?? NO_CALENDAR)
    );
    if (changed.length === 0) return;

    setSaving(true);
    setFailedNames([]);

    const results = await Promise.all(
      changed.map(async (apt) => {
        try {
          const calendarId = calendarIds[apt.link] ?? NO_CALENDAR;
          await updateApartment(apt.link, {
            price: prices[apt.link],
            calendar_id: calendarId || null,
          });
          return { apt, ok: true };
        } catch {
          return { apt, ok: false };
        }
      })
    );

    const failed = results.filter((r) => !r.ok);
    setSavedPrices((prev) => {
      const next = { ...prev };
      results.filter((r) => r.ok).forEach((r) => {
        next[r.apt.link] = prices[r.apt.link];
      });
      return next;
    });
    setSavedCalendarIds((prev) => {
      const next = { ...prev };
      results.filter((r) => r.ok).forEach((r) => {
        next[r.apt.link] = calendarIds[r.apt.link] ?? NO_CALENDAR;
      });
      return next;
    });

    setSaving(false);
    if (failed.length > 0) {
      setFailedNames(failed.map((r) => r.apt.name));
    } else {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  };

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-sm divide-y">
        {apartmentData.map((apt) => (
          <div
            key={apt.link}
            className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 p-4 sm:p-6"
          >
            <div>
              <p className="font-semibold text-gray-900">{apt.name}</p>
              <p className="text-sm text-gray-500">{apt.detail}</p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">€</span>
                <input
                  type="number"
                  min={0}
                  value={prices[apt.link] ?? apt.price}
                  onChange={(e) => handlePriceChange(apt.link, e.target.value)}
                  className="w-24 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-500">/ noć</span>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-64">
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  Kalendar:
                </span>
                <select
                  value={calendarIds[apt.link] ?? NO_CALENDAR}
                  onChange={(e) =>
                    handleCalendarChange(apt.link, e.target.value)
                  }
                  disabled={!calendars || calendars.length === 0}
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white disabled:opacity-60"
                >
                  <option value={NO_CALENDAR}>— Nije postavljen —</option>
                  {calendars?.map((cal) => (
                    <option key={cal.id} value={cal.id}>
                      {cal.summary}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {calendarsError && (
        <p className="text-sm text-red-600 mt-3">{calendarsError}</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
        <button
          onClick={handleSaveAll}
          disabled={saving}
          className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {saving ? "Spremanje..." : "Spremi sve"}
        </button>
        {saved && (
          <span className="text-sm text-green-600">Cijene su ažurirane.</span>
        )}
        {failedNames.length > 0 && (
          <span className="text-sm text-red-600">
            Neuspjelo ažuriranje: {failedNames.join(", ")}
          </span>
        )}
      </div>
    </div>
  );
}

const EMPTY_RESERVATION_FORM: CreateReservationPayload = {
  apartment_id: Number(apartmentData[0].link.replace("apartment_", "")),
  guest_name: "",
  guest_email: "",
  guest_phone_number: "",
  guest_address: "",
  start_date: "",
  end_date: "",
  note: "",
  guests: 1,
};

function NewReservationModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const [form, setForm] = useState<CreateReservationPayload>(
    EMPTY_RESERVATION_FORM
  );
  const [phoneCountryIso, setPhoneCountryIso] = useState(countryCodes[0].iso);
  const [phoneLocal, setPhoneLocal] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    field: keyof CreateReservationPayload,
    value: string | number
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.start_date || !form.end_date) {
      setError("Odaberite datum dolaska i odlaska.");
      return;
    }
    if (form.end_date <= form.start_date) {
      setError("Datum odlaska mora biti nakon datuma dolaska.");
      return;
    }

    const phoneCountry =
      countryCodes.find((c) => c.iso === phoneCountryIso) ?? countryCodes[0];
    const payload: CreateReservationPayload = {
      ...form,
      guest_phone_number: joinPhone(phoneCountry.dialCode, phoneLocal),
      guest_address: joinAddress({ street, city, postalCode, country }),
    };

    setSubmitting(true);
    try {
      await createReservation(payload);
      onCreated();
      onClose();
    } catch {
      setError("Nije moguće spremiti rezervaciju. Provjerite podatke.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-0 sm:p-4 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-none sm:rounded-2xl shadow-md p-5 sm:p-8 w-full h-full sm:h-auto max-w-lg sm:max-h-[90vh] overflow-y-auto"
      >
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Nova rezervacija
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="col-span-2 text-sm text-gray-700">
            Apartman
            <select
              value={form.apartment_id}
              onChange={(e) =>
                handleChange("apartment_id", Number(e.target.value))
              }
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {apartmentData.map((apt) => (
                <option
                  key={apt.link}
                  value={Number(apt.link.replace("apartment_", ""))}
                >
                  {apt.name}
                </option>
              ))}
            </select>
          </label>

          <label className="col-span-2 text-sm text-gray-700">
            Ime i prezime gosta
            <input
              type="text"
              required
              value={form.guest_name}
              onChange={(e) => handleChange("guest_name", e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="text-sm text-gray-700">
            Email
            <input
              type="email"
              required
              value={form.guest_email}
              onChange={(e) => handleChange("guest_email", e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="col-span-2 text-sm text-gray-700">
            Telefon
            <div className="mt-1 flex gap-2">
              <PhoneCountrySelect
                value={phoneCountryIso}
                onChange={setPhoneCountryIso}
              />
              <input
                type="tel"
                required
                value={phoneLocal}
                onChange={(e) => setPhoneLocal(e.target.value)}
                className="flex-1 min-w-0 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </label>

          <label className="col-span-2 text-sm text-gray-700">
            Adresa
            <div className="mt-1 space-y-2">
              <input
                type="text"
                required
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                placeholder="Ulica i kućni broj"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="Poštanski broj"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Grad"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <CountrySelect
                value={country}
                onChange={setCountry}
                placeholder="Država"
                className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </label>

          <label className="text-sm text-gray-700">
            Dolazak
            <input
              type="date"
              required
              value={form.start_date}
              onChange={(e) => handleChange("start_date", e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="text-sm text-gray-700">
            Odlazak
            <input
              type="date"
              required
              value={form.end_date}
              onChange={(e) => handleChange("end_date", e.target.value)}
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="text-sm text-gray-700">
            Broj gostiju
            <input
              type="number"
              min={1}
              required
              value={form.guests}
              onChange={(e) => handleChange("guests", Number(e.target.value))}
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>

          <label className="col-span-2 text-sm text-gray-700">
            Napomena
            <textarea
              value={form.note}
              onChange={(e) => handleChange("note", e.target.value)}
              rows={3}
              className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </label>
        </div>

        {error && <p className="text-sm text-red-600 mt-4">{error}</p>}

        <div className="flex items-center justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Odustani
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
          >
            {submitting ? "Spremanje..." : "Spremi rezervaciju"}
          </button>
        </div>
      </form>
    </div>
  );
}

function ReservationsPanel() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<Paginated<Reservation> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [confirmAccept, setConfirmAccept] = useState<Reservation | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Reservation | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const refetch = () => {
    setLoading(true);
    setError(null);
    getReservations({ page, limit: RESERVATIONS_PAGE_LIMIT })
      .then(setResult)
      .catch(() => setError("Nije moguće dohvatiti rezervacije."))
      .finally(() => setLoading(false));
  };

  useEffect(refetch, [page]);

  const reservations = result?.data ?? [];
  const totalPages = result ? Math.max(1, Math.ceil(result.total / result.limit)) : 1;

  const handleStatusChange = async (
    id: number,
    status: ReservationStatus,
    notifyGuest?: boolean
  ) => {
    setUpdatingId(id);
    try {
      const updated = await updateReservationStatus(id, status, notifyGuest);
      setResult((prev) =>
        prev
          ? {
              ...prev,
              data: prev.data.map((r) => (r.id === id ? updated : r)),
            }
          : prev
      );
    } catch {
      setError("Nije moguće ažurirati status rezervacije.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteReservation(id);
      setResult((prev) =>
        prev
          ? {
              ...prev,
              data: prev.data.filter((r) => r.id !== id),
              total: prev.total - 1,
            }
          : prev
      );
    } catch {
      setError("Nije moguće obrisati rezervaciju.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-end mb-4">
        <button
          onClick={() => setShowNewModal(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
        >
          + Nova rezervacija
        </button>
      </div>

      {showNewModal && (
        <NewReservationModal
          onClose={() => setShowNewModal(false)}
          onCreated={() => {
            if (page === 1) {
              refetch();
            } else {
              setPage(1);
            }
          }}
        />
      )}

      {confirmAccept && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Prihvati rezervaciju
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Želiš poslati mail gostu {confirmAccept.guest_name}?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => {
                  const id = confirmAccept.id;
                  setConfirmAccept(null);
                  handleStatusChange(id, "accepted", false);
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Ne
              </button>
              <button
                onClick={() => {
                  const id = confirmAccept.id;
                  setConfirmAccept(null);
                  handleStatusChange(id, "accepted", true);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Da
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Obriši rezervaciju
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Jesi li siguran da želiš obrisati rezervaciju za{" "}
              {confirmDelete.guest_name}? Ova radnja se ne može poništiti.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Odustani
              </button>
              <button
                onClick={() => {
                  const id = confirmDelete.id;
                  setConfirmDelete(null);
                  handleDelete(id);
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                Obriši
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && <p className="text-sm text-gray-500">Učitavanje...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && !error && reservations.length === 0 && (
        <p className="text-sm text-gray-500">Nema rezervacija.</p>
      )}

      {!loading && !error && reservations.length > 0 && (
        <>
          {/* Desktop/tablet: table with compact icon actions */}
          <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="p-4 font-medium">Apartman</th>
                  <th className="p-4 font-medium">Gost</th>
                  <th className="p-4 font-medium">Kontakt</th>
                  <th className="p-4 font-medium">Dolazak</th>
                  <th className="p-4 font-medium">Odlazak</th>
                  <th className="p-4 font-medium">Gosti</th>
                  <th className="p-4 font-medium">Cijena</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Napomena</th>
                  <th className="p-4 font-medium text-right">Akcije</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {reservations.map((r) => (
                  <tr key={r.id}>
                    <td className="p-4 whitespace-nowrap">
                      {APARTMENT_NAMES[r.apartment_id] ?? r.apartment_id}
                    </td>
                    <td className="p-4">
                      <p className="font-medium text-gray-900">
                        {r.guest_name}
                      </p>
                      <p className="text-gray-500">{r.guest_address}</p>
                    </td>
                    <td className="p-4">
                      <p>{r.guest_email}</p>
                      <p className="text-gray-500">{r.guest_phone_number}</p>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      {formatDate(r.start_date)}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      {formatDate(r.end_date)}
                    </td>
                    <td className="p-4 whitespace-nowrap">{r.guests}</td>
                    <td className="p-4 whitespace-nowrap">{r.price} €</td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_STYLES[r.status]}`}
                      >
                        {STATUS_LABELS[r.status]}
                      </span>
                    </td>
                    <td className="p-4 text-gray-500">{r.note || "—"}</td>
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setConfirmAccept(r)}
                          disabled={updatingId === r.id || r.status === "accepted"}
                          title="Prihvati"
                          aria-label="Prihvati"
                          className="p-2 text-green-700 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors disabled:opacity-50"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleStatusChange(r.id, "canceled")}
                          disabled={updatingId === r.id || r.status === "canceled"}
                          title="Odbij"
                          aria-label="Odbij"
                          className="p-2 text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setConfirmDelete(r)}
                          disabled={deletingId === r.id}
                          title="Obriši"
                          aria-label="Obriši"
                          className="p-2 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: stacked cards */}
          <div className="md:hidden space-y-3">
            {reservations.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-2xl shadow-sm p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {r.guest_name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {APARTMENT_NAMES[r.apartment_id] ?? r.apartment_id}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${STATUS_STYLES[r.status]}`}
                  >
                    {STATUS_LABELS[r.status]}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-gray-400 text-xs">Dolazak</p>
                    <p className="text-gray-900">{formatDate(r.start_date)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Odlazak</p>
                    <p className="text-gray-900">{formatDate(r.end_date)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Gosti</p>
                    <p className="text-gray-900">{r.guests}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Cijena</p>
                    <p className="text-gray-900">{r.price} €</p>
                  </div>
                </div>

                <div className="text-sm space-y-0.5">
                  <p className="text-gray-600">{r.guest_email}</p>
                  <p className="text-gray-600">{r.guest_phone_number}</p>
                  <p className="text-gray-500">{r.guest_address}</p>
                  {r.note && <p className="text-gray-500">{r.note}</p>}
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => setConfirmAccept(r)}
                    disabled={updatingId === r.id || r.status === "accepted"}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors disabled:opacity-50"
                  >
                    <Check className="w-4 h-4" />
                    Prihvati
                  </button>
                  <button
                    onClick={() => handleStatusChange(r.id, "canceled")}
                    disabled={updatingId === r.id || r.status === "canceled"}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-50"
                  >
                    <X className="w-4 h-4" />
                    Odbij
                  </button>
                  <button
                    onClick={() => setConfirmDelete(r)}
                    disabled={deletingId === r.id}
                    title="Obriši"
                    aria-label="Obriši"
                    className="px-3 py-2 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
            <p className="text-sm text-gray-500 text-center sm:text-left">
              Stranica {page} od {totalPages} ({result?.total} rezervacija)
            </p>
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="flex-1 sm:flex-none px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60"
              >
                Prethodna
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="flex-1 sm:flex-none px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60"
              >
                Sljedeća
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function AdminLogin({ onUnlock }: { onUnlock: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const ok = await adminLogin(username, password);
      if (ok) {
        sessionStorage.setItem(SESSION_KEY, "true");
        onUnlock();
      } else {
        setError("Neispravno korisničko ime ili lozinka.");
      }
    } catch {
      setError("Nije moguće povezati se s poslužiteljem. Pokušajte ponovno.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 pt-24 sm:pt-32">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl shadow-md p-8 w-full max-w-sm"
      >
        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          Administratorski pristup
        </h1>
        <input
          type="text"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError(null);
          }}
          placeholder="Korisničko ime"
          autoComplete="username"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(null);
          }}
          placeholder="Lozinka"
          autoComplete="current-password"
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
        />
        {error && <p className="text-sm text-red-600 mb-3">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-60"
        >
          {loading ? "Prijava u tijeku..." : "Prijava"}
        </button>
      </form>
    </div>
  );
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await adminLogout();
    } finally {
      sessionStorage.removeItem(SESSION_KEY);
      onLogout();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 pt-24 sm:pt-32 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-3 mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
            Admin panel
          </h1>
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            {loggingOut ? "Odjava u tijeku..." : "Odjava"}
          </button>
        </div>

        <div className="flex gap-2 border-b border-gray-200 mb-6 overflow-x-auto">
          {ADMIN_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 sm:px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "overview" && <OverviewPanel />}
        {activeTab === "pricing" && <PricingPanel />}
        {activeTab === "reservations" && <ReservationsPanel />}
      </div>
    </div>
  );
}

function Admin() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(SESSION_KEY) === "true"
  );

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  if (!unlocked) {
    return <AdminLogin onUnlock={() => setUnlocked(true)} />;
  }

  return <AdminPanel onLogout={() => setUnlocked(false)} />;
}

export default Admin;
