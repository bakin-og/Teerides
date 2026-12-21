import { useState } from "react";

const VehicleImage = ({ src, alt, className, loading = "eager" }) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) return <span className="vehicle-photo-unavailable">Photo unavailable</span>;

  return <img src={src} alt={alt} className={className} loading={loading} decoding="async" onError={() => setFailed(true)} />;
};

export default VehicleImage;
