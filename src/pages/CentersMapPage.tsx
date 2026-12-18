import { useEffect, useRef, useState } from "react";
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from "@vis.gl/react-google-maps";
import { ExternalLink, Loader2, LocateFixed, MapPin, Search } from "lucide-react";
import { useTranslation } from "../context/TranslationContext";
import { PageRoute } from "../types";

interface CentersMapPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface DiscoveredPlace {
  id: string;
  name: string;
  address: string;
  location: { lat: number; lng: number };
  googleMapsUri?: string;
}

interface GroundedPlaceLink {
  name?: string;
  url: string;
}

const CITY_CENTERS = [
  { name: "Bengaluru", lat: 12.9716, lng: 77.5946 },
  { name: "Mysuru", lat: 12.2958, lng: 76.6394 },
  { name: "Hubballi-Dharwad", lat: 15.3647, lng: 75.124 },
  { name: "Mangaluru", lat: 12.9141, lng: 74.856 },
  { name: "Belagavi", lat: 15.8497, lng: 74.4977 },
  { name: "Kalaburagi", lat: 17.3297, lng: 76.8343 },
  { name: "Shivamogga", lat: 13.9299, lng: 75.5681 },
  { name: "Tumakuru", lat: 13.3379, lng: 77.1173 },
];

const CENTER_TYPES = [
  { label: "Gram One", query: "Gram One center" },
  { label: "Karnataka One", query: "Karnataka One center" },
  { label: "Bangalore One", query: "Bangalore One center" },
  { label: "Nadakacheri", query: "Nadakacheri Atalji Janasnehi Kendra" },
  { label: "Raitha Samparka", query: "Raitha Samparka Kendra" },
  { label: "Govt Hospital", query: "Government Hospital Arogya Karnataka" },
];

interface MapInnerProps {
  centerLat: number;
  centerLng: number;
  searchQuery: string;
  searchNonce: number;
  onResults: (places: DiscoveredPlace[]) => void;
  onLoading: (loading: boolean) => void;
  onError: (msg: string | null) => void;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  places: DiscoveredPlace[];
}

function MapControllerAndMarkers({
  centerLat,
  centerLng,
  searchQuery,
  searchNonce,
  onResults,
  onLoading,
  onError,
  selectedId,
  onSelect,
  places,
}: MapInnerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary("places");

  const onResultsRef = useRef(onResults);
  const onLoadingRef = useRef(onLoading);
  const onErrorRef = useRef(onError);
  const onSelectRef = useRef(onSelect);
  onResultsRef.current = onResults;
  onLoadingRef.current = onLoading;
  onErrorRef.current = onError;
  onSelectRef.current = onSelect;

  const lastKeyRef = useRef("");

  useEffect(() => {
    if (map) {
      map.panTo({ lat: centerLat, lng: centerLng });
    }
  }, [map, centerLat, centerLng]);

  useEffect(() => {
    if (!placesLib || !searchQuery.trim()) return;
    const requestKey = `${searchQuery}|${centerLat.toFixed(3)}|${centerLng.toFixed(3)}|${searchNonce}`;
    if (lastKeyRef.current === requestKey) return;

    let cancelled = false;
    onLoadingRef.current(true);
    onErrorRef.current(null);

    const runSearch = async () => {
      try {
        const { places: found } = await placesLib.Place.searchByText({
          textQuery: searchQuery,
          fields: ["id", "displayName", "formattedAddress", "location", "googleMapsURI"],
          locationBias: {
            center: { lat: centerLat, lng: centerLng },
            radius: 15000,
          },
          maxResultCount: 10,
          language: "en-IN",
          region: "IN",
        });

        if (cancelled) return;
        lastKeyRef.current = requestKey;

        type PlaceLike = {
          id?: string | null;
          displayName?: string | null;
          formattedAddress?: string | null;
          location?: { lat: () => number; lng: () => number } | null;
          googleMapsURI?: string | null;
        };

        const mapped: DiscoveredPlace[] = ((found ?? []) as PlaceLike[])
          .filter((p) => Boolean(p.location))
          .map((p, idx) => ({
            id: p.id || `place-${idx}`,
            name: p.displayName || "Service Center",
            address: p.formattedAddress || "",
            location: {
              lat: p.location!.lat(),
              lng: p.location!.lng(),
            },
            googleMapsUri: p.googleMapsURI ?? undefined,
          }));

        onResultsRef.current(mapped);
        onSelectRef.current(mapped[0]?.id ?? null);

        if (mapped.length === 0) {
          onErrorRef.current("No matching centers found nearby. Try another district or center type.");
        }
      } catch (err: unknown) {
        if (cancelled) return;
        lastKeyRef.current = requestKey;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes("RESOURCE_EXHAUSTED") || msg.includes("OVER_QUERY_LIMIT") || msg.includes("429")) {
          window.dispatchEvent(new CustomEvent("gmp-quota-exceeded"));
        }
        onErrorRef.current("Unable to fetch live center pins right now. Please try again later.");
        onResultsRef.current([]);
      } finally {
        if (!cancelled) onLoadingRef.current(false);
      }
    };

    void runSearch();
    return () => {
      cancelled = true;
    };
  }, [placesLib, searchQuery, centerLat, centerLng, searchNonce]);

  const selectedPlace = places.find((p) => p.id === selectedId) ?? null;

  return (
    <>
      {places.map((p) => (
        <AdvancedMarker
          key={p.id}
          position={p.location}
          title={p.name}
          onClick={() => onSelect(p.id)}
        >
          <Pin
            background={p.id === selectedId ? "#9a2a1d" : "#1e1b18"}
            borderColor="#ffffff"
            glyphColor="#ffffff"
            scale={p.id === selectedId ? 1.15 : 0.95}
          />
        </AdvancedMarker>
      ))}

      {selectedPlace && (
        <InfoWindow
          position={selectedPlace.location}
          onCloseClick={() => onSelect(null)}
        >
          <div className="p-1 max-w-[240px] text-ink">
            <h3 className="font-semibold text-sm leading-snug">{selectedPlace.name}</h3>
            {selectedPlace.address && (
              <p className="text-xs text-ink-muted mt-1">{selectedPlace.address}</p>
            )}
            {selectedPlace.googleMapsUri && (
              <a
                href={selectedPlace.googleMapsUri}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-accent underline mt-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function CentersMapPage({ onNavigate }: CentersMapPageProps) {
  const { t } = useTranslation();
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

  const [activeCity, setActiveCity] = useState(CITY_CENTERS[0]);
  const [activeType, setActiveType] = useState(CENTER_TYPES[0]);
  const [customQuery, setCustomQuery] = useState("");
  const [searchNonce, setSearchNonce] = useState(1);

  const [places, setPlaces] = useState<DiscoveredPlace[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loadingMap, setLoadingMap] = useState(false);
  const [mapError, setMapError] = useState<string | null>(null);

  const [groundedQuery, setGroundedQuery] = useState("");
  const [groundedText, setGroundedText] = useState("");
  const [groundedPlaces, setGroundedPlaces] = useState<GroundedPlaceLink[]>([]);
  const [loadingGrounded, setLoadingGrounded] = useState(false);
  const [groundedError, setGroundedError] = useState<string | null>(null);

  const activeQuery = customQuery.trim()
    ? `${customQuery.trim()} near ${activeCity.name}, Karnataka`
    : `${activeType.query} in ${activeCity.name}, Karnataka`;

  function handleUseMyLocation() {
    if (!navigator.geolocation) {
      setMapError("Geolocation is not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setActiveCity({
          name: "My Location",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setSearchNonce((n) => n + 1);
      },
      () => {
        setMapError("Location permission denied. Please choose a Karnataka city above.");
      }
    );
  }

  async function handleAskGrounded(q?: string) {
    const queryToSend = (q ?? groundedQuery).trim();
    if (!queryToSend || loadingGrounded) return;
    setLoadingGrounded(true);
    setGroundedError(null);

    try {
      const response = await fetch("/api/maps-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: queryToSend,
          latitude: activeCity.lat,
          longitude: activeCity.lng,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to fetch nearby center advice.");
      }
      setGroundedText(data.text || "");
      setGroundedPlaces(Array.isArray(data.places) ? data.places : []);
    } catch (err) {
      setGroundedError(
        err instanceof Error ? err.message : "Could not reach the Maps advisor right now."
      );
    } finally {
      setLoadingGrounded(false);
    }
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-subtle mb-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="hover:text-ink underline underline-offset-2 cursor-pointer"
          >
            {t("Home")}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{t("Service Centers Map")}</span>
        </nav>

        <div className="pb-8 border-b border-line mb-8 max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
            {t("Google Maps Locator")}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-ink tracking-tight">
            {t("Find Gram One, Karnataka One & Welfare Centers")}
          </h1>
          <p className="text-base text-ink-muted mt-3 leading-relaxed">
            {t("Search live verified application centers, Nadakacheri offices, Raitha Samparka Kendras, and Arogya Karnataka hospitals across Karnataka powered by Google Maps Platform.")}
          </p>
        </div>

        {/* Controls */}
        <div className="bg-surface border border-line rounded-xl p-4 sm:p-5 mb-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CENTER_TYPES.map((ct) => {
                const active = ct.label === activeType.label && !customQuery.trim();
                return (
                  <button
                    key={ct.label}
                    type="button"
                    onClick={() => {
                      setCustomQuery("");
                      setActiveType(ct);
                      setSearchNonce((n) => n + 1);
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? "bg-accent text-white"
                        : "bg-surface-muted text-ink-muted hover:text-ink"
                    }`}
                  >
                    {t(ct.label)}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleUseMyLocation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink border border-line-strong rounded-md hover:bg-surface-muted transition-colors whitespace-nowrap cursor-pointer"
            >
              <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t("Use My Location")}</span>
            </button>
          </div>

          <div className="pt-3 border-t border-line flex flex-col md:flex-row md:items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-ink-subtle font-medium mr-1">{t("District")}:</span>
              {CITY_CENTERS.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => {
                    setActiveCity(c);
                    setSearchNonce((n) => n + 1);
                  }}
                  className={`px-2.5 py-1 rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                    activeCity.name === c.name
                      ? "bg-ink text-white border-ink"
                      : "bg-canvas text-ink-muted border-line-strong hover:text-ink"
                  }`}
                >
                  {t(c.name)}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSearchNonce((n) => n + 1);
              }}
              className="md:ml-auto flex items-center gap-2 w-full md:w-72"
            >
              <div className="relative flex-1">
                <Search
                  className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder={t("Custom center search...")}
                  className="w-full bg-canvas border border-line-strong rounded-md pl-9 pr-3 py-1.5 text-xs text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-medium bg-ink text-white rounded-md hover:bg-ink/90 whitespace-nowrap cursor-pointer"
              >
                {t("Search")}
              </button>
            </form>
          </div>
        </div>

        {/* Map + Results Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-surface border border-line rounded-xl overflow-hidden min-h-[420px] h-[460px] relative">
            {apiKey ? (
              <APIProvider
                apiKey={apiKey}
                libraries={["places", "marker"]}
                language="en"
                region="IN"
              >
                <GoogleMap
                  mapId="DEMO_MAP_ID"
                  defaultCenter={{ lat: activeCity.lat, lng: activeCity.lng }}
                  defaultZoom={12}
                  gestureHandling="greedy"
                  internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
                  style={{ width: "100%", height: "100%" }}
                >
                  <MapControllerAndMarkers
                    centerLat={activeCity.lat}
                    centerLng={activeCity.lng}
                    searchQuery={activeQuery}
                    searchNonce={searchNonce}
                    onResults={setPlaces}
                    onLoading={setLoadingMap}
                    onError={setMapError}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                    places={places}
                  />
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-ink-muted bg-surface-muted">
                <MapPin className="w-6 h-6 text-accent mb-2" aria-hidden="true" />
                <p className="text-sm font-medium text-ink">
                  Google Maps browser key is not active yet.
                </p>
                <p className="text-xs text-ink-subtle mt-1 max-w-sm">
                  You can still ask the live Maps-grounded center advisor below to look up verified
                  Gram One and Karnataka One locations.
                </p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 bg-surface border border-line rounded-xl p-5 flex flex-col h-[460px]">
            <div className="pb-3 border-b border-line flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-ink">
                {t("Live Results")} · {t(activeCity.name)}
              </h2>
              {loadingMap && (
                <Loader2 className="w-4 h-4 animate-spin text-accent" aria-hidden="true" />
              )}
            </div>

            {mapError && (
              <p className="text-xs text-accent bg-accent-soft px-3 py-2 rounded-md mt-3">
                {t(mapError)}
              </p>
            )}

            <div className="flex-1 overflow-y-auto divide-y divide-line mt-2">
              {places.length === 0 && !loadingMap && !mapError && (
                <p className="py-8 text-xs text-ink-subtle">
                  {t("Select a district and center type to view live verified Google Maps locations.")}
                </p>
              )}

              {places.map((p) => {
                const active = p.id === selectedId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={`w-full text-left py-3 px-2 rounded-md transition-colors cursor-pointer ${
                      active ? "bg-accent-soft" : "hover:bg-canvas"
                    }`}
                  >
                    <p className="text-sm font-semibold text-ink leading-snug">{p.name}</p>
                    {p.address && (
                      <p className="text-xs text-ink-muted mt-0.5 line-clamp-2">{p.address}</p>
                    )}
                    {p.googleMapsUri && (
                      <a
                        href={p.googleMapsUri}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent underline mt-1.5"
                      >
                        <span>{t("Directions")}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Maps-Grounded Assistant */}
        <section className="mt-10 bg-surface border border-line rounded-xl p-6 sm:p-8">
          <div className="max-w-2xl mb-5">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-1.5">
              {t("Maps-Grounded Advisor")}
            </p>
            <h2 className="text-2xl font-semibold text-ink">
              {t("Ask About Nearby Application Centers")}
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              {t("Powered by live Google Maps grounding around")} {t(activeCity.name)}.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleAskGrounded();
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={groundedQuery}
              onChange={(e) => setGroundedQuery(e.target.value)}
              placeholder={`${t("Ask where to apply near")} ${t(activeCity.name)}...`}
              className="flex-1 bg-canvas border border-line-strong rounded-md px-4 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              disabled={!groundedQuery.trim() || loadingGrounded}
              className="px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-medium rounded-md whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {loadingGrounded ? t("Searching Maps...") : t("Ask Advisor")}
            </button>
          </form>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-muted">
            <span className="text-ink-subtle">{t("Quick prompts")}:</span>
            {[
              `Nearest Gram One center in ${activeCity.name}`,
              `Government hospitals accepting Arogya Karnataka in ${activeCity.name}`,
              `Raitha Samparka Kendra near ${activeCity.name}`,
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => {
                  setGroundedQuery(q);
                  void handleAskGrounded(q);
                }}
                className="underline decoration-line-strong underline-offset-4 hover:text-accent cursor-pointer"
              >
                {t(q)}
              </button>
            ))}
          </div>

          {groundedError && (
            <p className="mt-4 text-sm text-accent bg-accent-soft px-4 py-2.5 rounded-md">
              {t(groundedError)}
            </p>
          )}

          {groundedText && (
            <div className="mt-5 pt-5 border-t border-line space-y-4">
              <div className="text-sm sm:text-[15px] text-ink leading-relaxed whitespace-pre-wrap max-w-3xl">
                {groundedText}
              </div>

              {groundedPlaces.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                    {t("Verified Google Maps Links")}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {groundedPlaces.map((pl) => (
                      <a
                        key={pl.url}
                        href={pl.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-ink bg-canvas border border-line-strong rounded-md hover:border-accent hover:text-accent transition-colors"
                      >
                        <span>{pl.name || t("Open place on Google Maps")}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
