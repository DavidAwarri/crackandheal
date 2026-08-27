interface LocationMapProps {
  /** Latitude of the map centre and marker. */
  lat: number;
  /** Longitude of the map centre and marker. */
  lng: number;
  /** Accessible title for the embedded map. */
  label: string;
  /** Half-width of the visible area in degrees of longitude. Smaller = closer. */
  spanDeg?: number;
  className?: string;
}

/**
 * Interactive map backed by OpenStreetMap's embed endpoint — no API key and no
 * client-side JS required, so it renders straight from a server component.
 */
export default function LocationMap({
  lat,
  lng,
  label,
  spanDeg = 0.045,
  className = "",
}: LocationMapProps) {
  // The embed takes a bounding box rather than a zoom level. Latitude gets half
  // the span so wide containers don't stretch the view vertically.
  const bbox = [
    lng - spanDeg,
    lat - spanDeg / 2,
    lng + spanDeg,
    lat + spanDeg / 2,
  ]
    .map((coord) => coord.toFixed(5))
    .join(",");

  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <iframe
      title={label}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={`w-full h-full border-0 ${className}`}
    />
  );
}
