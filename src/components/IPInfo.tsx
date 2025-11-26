import type { IPData } from "../types/types";

interface IPInfoProps {
  ipData: IPData;
}

const IPInfo: React.FC<IPInfoProps> = ({ ipData }) => {
  const { ip, isp, location } = ipData;

  return (
    <div className="d-flex justify-content-center"
    >
      <div className="row bg-light rounded p-4 mb-4 shadow w-75" 
      id="ip-results">
        <div className="col-md-3 mb-3 info border-end">
          <p className="text-muted">IP Address</p>
          <h5>{ip}</h5>
        </div>
        <div className="col-md-3 mb-3 info border-end">
          <p className="text-muted">Location</p>
          <h5>{location.city}, {location.region}</h5>
          <h5>{location.postalCode}</h5>
        </div>
        <div className="col-md-3 mb-3 info border-end">
          <p className="text-muted">Timezone</p>
          <h5>UTC {location.timezone}</h5>
        </div>
        <div className="col-md-3 mb-3 info">
          <p className="text-muted">ISP</p>
          <h5>{isp}</h5>
        </div>
      </div>
    </div>
  );
};

export default IPInfo;