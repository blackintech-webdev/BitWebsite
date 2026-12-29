import { Link } from "react-router-dom";
import "./Interested.css";
import Button from "../Buttons/Button";

function Interested() {
  return (
    <section className="interested">
      <div className="interested-content">
        <h2 className="interested-heading">
          Interested in joining or supporting us?
        </h2>
        <Button color="purple" as={Link} to="/get-involved">
          Let’s Connect
        </Button>
      </div>
    </section>
  );
}

export default Interested;
