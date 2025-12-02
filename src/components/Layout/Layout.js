import { useState, React } from "react";
import { Outlet } from "react-router-dom";
import NavLink from "../Styled/NavLink.styled";
import H1Title from "../Styled/H1Title.styled";

const Layout = () => {
  const [nightMode, setNightMode] = useState(false);

  return (
    <>
      <div>
        <H1Title>台灣天氣</H1Title>
      </div>
      <nav>
        <ul>
          <li>
            <NavLink to="Weathers">一周天氣</NavLink>
          </li>
          <li>
            <NavLink to="CountyWeather">縣市天氣</NavLink>
          </li>
        </ul>
      </nav>
      <Outlet />
    </>
  );
};

export default Layout;
