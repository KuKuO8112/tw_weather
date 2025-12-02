import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Weathers from "./components/Layout/Weathers/Weathers";
import CountyWeather from "./components/Layout/CountyWeather/CountyWeather";
import { counties } from "./Functions/weatherData";

const App = () => {
  const auth = "CWB-1BB4F58F-A995-4B2D-8131-BEBD593FDF4F";

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="Weathers" element={<Weathers authorization={auth} />} />
          <Route
            path="CountyWeather/*"
            element={<CountyWeather counties={counties} authorization={auth} />}
          />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
