import { useEffect, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMapsLibrary,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Phone, Clock, MessageCircle, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl, formatTelHref } from '../utils/furniture';

interface LivePlaceData {
  displayName?: string;
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
  weekdayDescriptions?: string[];
}

function isQuotaError(err: unknown): boolean {
  const msg = String(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OverQuotaMapError')
  );
}

function TajMapCanvas({
  onPlaceLoaded,
}: {
  onPlaceLoaded: (data: LivePlaceData) => void;
}) {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!placesLib?.Place?.searchByText) return;
    let active = true;

    const loadVerifiedPlace = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: 'TAJ FURNITURE Corlim Goa',
          locationBias: {
            center: BUSINESS_INFO.coordinates,
            radius: 500,
          },
          fields: [
            'displayName',
            'formattedAddress',
            'nationalPhoneNumber',
            'rating',
            'userRatingCount',
            'regularOpeningHours',
            'googleMapsURI',
          ],
          maxResultCount: 1,
        });

        const place = response?.places?.[0];
        if (!active || !place) return;

        onPlaceLoaded({
          displayName: place.displayName ?? undefined,
          formattedAddress: place.formattedAddress ?? undefined,
          nationalPhoneNumber: place.nationalPhoneNumber ?? undefined,
          rating: place.rating ?? undefined,
          userRatingCount: place.userRatingCount ?? undefined,
          googleMapsURI: place.googleMapsURI ?? undefined,
          weekdayDescriptions: place.regularOpeningHours?.weekdayDescriptions ?? undefined,
        });
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void loadVerifiedPlace();

    return () => {
      active = false;
    };
  }, [placesLib, onPlaceLoaded]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return <FallbackLocationMap />;
  }

  return (
    <div className="w-full h-[380px] sm:h-[440px] lg:h-full min-h-[420px]">
      <GoogleMap
        defaultCenter={BUSINESS_INFO.coordinates}
        defaultZoom={16}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={BUSINESS_INFO.coordinates}
          title={BUSINESS_INFO.legalName}
          onClick={() => setInfoOpen((prev) => !prev)}
        >
          <Pin
            background="#1B4332"
            borderColor="#143326"
            glyphColor="#FAF9F6"
            scale={1.2}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#1C1917] font-sans">
              <p className="font-semibold text-sm">{BUSINESS_INFO.legalName}</p>
              <p className="text-xs text-[#57534E] mt-1">
                {BUSINESS_INFO.fullAddress}
              </p>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs font-semibold text-[#1B4332] underline"
              >
                Open in Google Maps
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function FallbackLocationMap() {
  return (
    <div className="w-full h-[380px] sm:h-[440px] lg:h-full min-h-[420px] bg-gradient-to-br from-[#EAE5DC] via-[#E2DBCF] to-[#D6CEC2] flex flex-col items-center justify-center p-8 text-center text-[#1C1917]">
      <div className="w-12 h-12 rounded-full bg-[#1B4332] text-white flex items-center justify-center mb-4 shadow-md">
        <MapPin className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="font-display text-2xl font-medium">{BUSINESS_INFO.legalName}</h3>
      <p className="mt-2 text-sm text-[#44403C] max-w-md">
        {BUSINESS_INFO.fullAddress}
      </p>
      <p className="mt-1 text-xs text-[#78716C] tabular-nums">
        {BUSINESS_INFO.plusCode} · {BUSINESS_INFO.coordinates.lat.toFixed(5)}° N,{' '}
        {BUSINESS_INFO.coordinates.lng.toFixed(5)}° E
      </p>
      <a
        href={BUSINESS_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1C1917] text-white text-xs font-semibold hover:bg-[#3A322C] transition-colors"
      >
        <Navigation className="w-4 h-4" aria-hidden="true" />
        <span>Get Directions on Google Maps</span>
      </a>
    </div>
  );
}

export function LocationMapSection() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [livePlace, setLivePlace] = useState<LivePlaceData | null>(null);

  const displayAddress = livePlace?.formattedAddress || BUSINESS_INFO.fullAddress;
  const displayPhone = BUSINESS_INFO.phoneDisplay;
  const displayRating = livePlace?.rating ?? BUSINESS_INFO.googleRating;
  const mapsDirectionsUrl = BUSINESS_INFO.googleMapsUrl;

  const whatsappHref = buildWhatsAppUrl(
    BUSINESS_INFO.phoneDigits,
    'Hello Taj Furniture, I would like to visit your showroom in Corlim, Goa. Please confirm availability.'
  );

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF9F6] text-[#1C1917]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 text-xs font-medium text-[#78716C] mb-3">
            <span>Visit Our Workshop & Showroom</span>
            <span aria-hidden="true">·</span>
            <span>Corlim, Goa</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
            Find Taj Furniture on Google Maps
          </h2>
          <p className="mt-3 text-base text-[#44403C] leading-relaxed">
            Visit us at Ravalnath Nagar, Mangaddo in Corlim to inspect timber samples, discuss room dimensions, or request an on-site home visit across Goa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Map Container */}
          <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#E5E0D8] bg-[#EAE5DC]">
            {apiKey && apiKey.trim() !== '' && apiKey !== 'MY_GOOGLE_MAPS_API_KEY' ? (
              <APIProvider apiKey={apiKey} language="en" region="IN">
                <TajMapCanvas onPlaceLoaded={setLivePlace} />
              </APIProvider>
            ) : (
              <FallbackLocationMap />
            )}
          </div>

          {/* Verified Business Profile Card */}
          <div className="lg:col-span-5 bg-[#F3F1ED] rounded-xl border border-[#E5E0D8] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E5E0D8]">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                    {livePlace?.displayName || BUSINESS_INFO.legalName}
                  </h3>
                  <p className="text-xs text-[#78716C] mt-1">
                    {BUSINESS_INFO.category}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="inline-flex items-center gap-1 text-sm font-semibold text-[#1C1917]">
                    <Star className="w-4 h-4 text-[#8B5E34] fill-[#8B5E34]" aria-hidden="true" />
                    <span className="tabular-nums">{displayRating}</span>
                  </div>
                  {livePlace?.userRatingCount ? (
                    <p className="text-xs text-[#78716C] tabular-nums">
                      {livePlace.userRatingCount} reviews
                    </p>
                  ) : (
                    <p className="text-xs text-[#78716C]">Google Rating</p>
                  )}
                </div>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#8B5E34] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">Address</p>
                    <p className="text-[#44403C] mt-0.5 leading-relaxed">{displayAddress}</p>
                    <p className="text-xs text-[#78716C] mt-1">Plus Code: {BUSINESS_INFO.plusCode}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#8B5E34] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">Phone & WhatsApp</p>
                    <a
                      href={formatTelHref(displayPhone)}
                      className="inline-block mt-0.5 text-[#1C1917] font-medium hover:text-[#8B5E34] underline underline-offset-4 tabular-nums"
                    >
                      {displayPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#8B5E34] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">Business Hours</p>
                    <p className="text-[#44403C] mt-0.5 tabular-nums">
                      {BUSINESS_INFO.hoursDisplay}
                    </p>
                    <p className="text-xs text-[#78716C] mt-0.5">{BUSINESS_INFO.hoursNote}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E0D8] flex flex-col sm:flex-row gap-3">
              <a
                href={mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1C1917] text-white text-xs sm:text-sm font-semibold hover:bg-[#3A322C] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1B4332] text-white text-xs sm:text-sm font-semibold hover:bg-[#143326] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
