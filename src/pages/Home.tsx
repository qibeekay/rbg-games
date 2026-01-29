import Homepage from "../components/home/Homepage";
import { useTitle } from "../utils/useTitle";

const Home = () => {
  useTitle("Accept Mission - Home");
  return (
    <div>
      <Homepage />
    </div>
  );
};

export default Home;
