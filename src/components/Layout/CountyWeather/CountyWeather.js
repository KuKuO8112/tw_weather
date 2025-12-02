import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Outlet, useNavigate } from "react-router-dom";
import Counties from "./Counties/Counties";
import { countySort } from "../../../Functions/weatherData";

const CountyWeather = ({ counties, authorization }) => {
  const navigate = useNavigate();
  const URL = //openData API URL
    "https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-091?Authorization=" +
    authorization;
  const weekDay = [
    "星期日",
    "星期一",
    "星期二",
    "星期三",
    "星期四",
    "星期五",
    "星期六",
  ];
  const [weatherData, setWeatherData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dateData, setDateData] = useState([]);
  const LinkHandler = (data) => {
    if (data.target.value === "") {
    } else {
      let countyPath = "Counties/" + data.target.value;
      navigate(countyPath);
    }
  };
  useEffect(() => {
    fetch(URL)
      .then((res) => res.json())
      .then((data) => {
        return countySort(data.records.Locations[0].Location); //將縣市做排序
      })
      .then((data) => {
        setWeatherData(data);
        return data[0].WeatherElement[0].Time; //取得資料時間
      })
      .then((data) => {
        let dateData = [];
        if (data.length % 2 === 1) {
          for (let i = 1; i < data.length; i += 2) {
            let days = new Date(
              data[i].StartTime.split("T")[0].replace("-", "/")
            );
            dateData.push({
              day: weekDay[days.getDay()],
              simpleDate:
                data[i].StartTime.split("T")[0].split("-")[1] +
                "/" +
                data[i].StartTime.split("T")[0].split("-")[2],
            });
          }
        } else if (data.length % 2 === 0) {
          for (let j = 0; j < data.length; j += 2) {
            let days = new Date(
              data[j].StartTime.split("T")[0].replace("-", "/")
            );
            dateData.push({
              day: weekDay[days.getDay()],
              simpleDate:
                data[j].StartTime.split("T")[0].split("-")[1] +
                "/" +
                data[j].StartTime.split("T")[0].split("-")[2],
            });
          }
        }
        setIsLoading(false);
        setDateData(dateData);
      })
      .catch((e) => {
        console.log(e);
      });
  }, []);

  return (
    <>
      {isLoading ? (
        <div>loading</div>
      ) : (
        <>
          <select
            onChange={(e) => {
              LinkHandler(e);
            }}
          >
            <option value={""}>請選擇</option>
            {counties.map((data, index) => {
              return (
                <option key={index} value={data.countyName}>
                  {data.countyName}
                </option>
              );
            })}
          </select>
          <Routes>
            {counties.map((data, index) => {
              return (
                <Route
                  key={index}
                  path={"Counties/" + data.countyName}
                  element={
                    <Counties
                      countiesData={data.countyName}
                      countiesNum={data.countyNum}
                      dateData={dateData}
                      weatherData={weatherData}
                    />
                  }
                />
              );
            })}
          </Routes>
          <Outlet />
        </>
      )}
    </>
  );
};
export default CountyWeather;
