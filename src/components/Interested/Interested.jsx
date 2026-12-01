import { Link } from "react-router-dom";
import "./Interested.css";

function Interested() {
  return (
    <section className="interested">
      <div className="interested-content">
        <h2 className="interested-heading">
          Interested in joining or supporting us?
        </h2>

        {/* Note: Replace with reusable purple Button component once developed. */}
        <Link to="/get-involved" className="interested-button">
          Let’s Connect
        </Link>
      </div>
    </section>
  );
}

export default Interested;