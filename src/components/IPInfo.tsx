import type { IPData } from "../types/types";

interface IPInfoProps {
  ipData: IPData;
}

const IPInfo: React.FC<IPInfoProps> = ({ ipData }) => {
  const { ip, isp, location } = ipData;

  return (
    <div className="d-flex justify-content-center">
      <div className="row text-center bg-light rounded p-4 mb-4" id="ip-results">
        <div className="col-md-3 mb-3 info border-end">
          <h5>IP Address</h5>
          <p>{ip}</p>
        </div>
        <div className="col-md-3 mb-3 info border-end">
          <h5>Location</h5>
          <p>{location.city}, {location.region}</p>
          <p>{location.postalCode}</p>
        </div>
        <div className="col-md-3 mb-3 info border-end">
          <h5>Timezone</h5>
          <p>UTC {location.timezone}</p>
        </div>
        <div className="col-md-3 mb-3 info">
          <h5>ISP</h5>
          <p>{isp}</p>
        </div>
      </div>
    </div>
  );
};

export default IPInfo;