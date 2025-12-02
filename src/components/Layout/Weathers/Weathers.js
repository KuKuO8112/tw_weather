import React, { useEffect, useState } from "react";
import Table from "../../Styled/WeathersStyled/TableStyled/Table.styled";
import FilterButton from "../../Styled/WeathersStyled/FilterButton.styled";
import H2Title from "../../Styled/WeathersStyled/H2Title.styled";
import {
  countySort,
  countyFilter,
  setWeekDayData,
  setWeekNightData,
} from "../../../Functions/weatherData";
import weatherIcons from "../../../Functions/IconsImg";

const Weathers = ({ nightMode, setNightMode, authorization }) => {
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
  const [area, setArea] = useState("全臺");
  const [buttonClickColor, setButtonClickColor] = useState([1, 0, 0, 0, 0, 0]);
  const [dateData, setDateData] = useState([]);

  const areaButtonHandler = (area, clickedNum) => {
    let colorArray = [0, 0, 0, 0, 0, 0];
    colorArray[clickedNum] = 1;
    setButtonClickColor(colorArray);
    setArea(area);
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
            let day = new Date(
              data[i].StartTime.split("T")[0].replace("-", "/")
            );
            dateData.push({
              day: weekDay[day.getDay()],
              simpleDate:
                data[i].StartTime.split("T")[0].split("-")[1] +
                "/" +
                data[i].StartTime.split("T")[0].split("-")[2],
            });
          }
        } else if (data.length % 2 === 0) {
          for (let j = 0; j < data.length; j += 2) {
            let day = new Date(
              data[j].StartTime.split("T")[0].replace("-", "/")
            );
            dateData.push({
              day: weekDay[day.getDay()],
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
          <H2Title>臺灣各縣市鄉鎮未來1週天氣預報</H2Title>
          <div>
            <ul style={{ display: "flex", listStyleType: "none" }}>
              <li>
                <FilterButton
                  clicked={buttonClickColor[0]}
                  onClick={() => {
                    areaButtonHandler("全臺", 0);
                  }}
                >
                  全臺
                </FilterButton>
              </li>
              <li>
                <FilterButton
                  clicked={buttonClickColor[1]}
                  onClick={() => {
                    areaButtonHandler("北部", 1);
                  }}
                >
                  北部
                </FilterButton>
              </li>
              <li>
                <FilterButton
                  clicked={buttonClickColor[2]}
                  onClick={() => {
                    areaButtonHandler("中部", 2);
                  }}
                >
                  中部
                </FilterButton>
              </li>
              <li>
                <FilterButton
                  clicked={buttonClickColor[3]}
                  onClick={() => {
                    areaButtonHandler("南部", 3);
                  }}
                >
                  南部
                </FilterButton>
              </li>
              <li>
                <FilterButton
                  clicked={buttonClickColor[4]}
                  onClick={() => {
                    areaButtonHandler("東部", 4);
                  }}
                >
                  東部
                </FilterButton>
              </li>
              <li>
                <FilterButton
                  clicked={buttonClickColor[5]}
                  onClick={() => {
                    areaButtonHandler("外島", 5);
                  }}
                >
                  外島
                </FilterButton>
              </li>
            </ul>
          </div>
          <div>
            <Table>
              <thead>
                <tr>
                  <td style={{ backgroundColor: "#f0f0f0" }}>縣市</td>
                  <td style={{ backgroundColor: "#f0f0f0" }}>時間</td>
                  <td
                    style={{
                      //判斷是否為周末，是的話背景顯示紅色
                      backgroundColor:
                        dateData[0].day === "星期六"
                          ? "#FF6060"
                          : dateData[0].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                      //
                    }}
                  >
                    {dateData[0].simpleDate} <br /> {dateData[0].day}
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        dateData[1].day === "星期六"
                          ? "#FF6060"
                          : dateData[1].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                    }}
                  >
                    {dateData[1].simpleDate} <br /> {dateData[1].day}
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        dateData[2].day === "星期六"
                          ? "#ff7070"
                          : dateData[2].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                    }}
                  >
                    {dateData[2].simpleDate} <br /> {dateData[2].day}
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        dateData[3].day === "星期六"
                          ? "#FF6060"
                          : dateData[3].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                    }}
                  >
                    {dateData[3].simpleDate} <br /> {dateData[3].day}
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        dateData[4].day === "星期六"
                          ? "#FF6060"
                          : dateData[4].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                    }}
                  >
                    {dateData[4].simpleDate} <br /> {dateData[4].day}
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        dateData[5].day === "星期六"
                          ? "#FF6060"
                          : dateData[5].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                    }}
                  >
                    {dateData[5].simpleDate} <br /> {dateData[5].day}
                  </td>
                  <td
                    style={{
                      backgroundColor:
                        dateData[6].day === "星期六"
                          ? "#FF6060"
                          : dateData[6].day === "星期日"
                          ? "#FF6060"
                          : "#4A4AFF",
                      color: "white",
                    }}
                  >
                    {dateData[6].simpleDate} <br /> {dateData[6].day}
                  </td>
                </tr>
              </thead>
              <tbody>
                {weatherData
                  .filter((data) => {
                    return countyFilter(data, area);
                  })
                  .map((data) => {
                    return (
                      <>
                        <tr>
                          <th
                            style={{ backgroundColor: "#f0f0f0" }}
                            rowSpan={2}
                          >
                            <p>{data.LocationName}</p>
                          </th>
                          <td style={{ backgroundColor: "#f0f0f0" }}>白天</td>
                          {setWeekDayData(data).map((dayData, index) => {
                            return (
                              <td
                                style={{
                                  backgroundColor: "#f0f0f0",
                                  textAlign: "center",
                                }}
                                key={index}
                              >
                                {weatherIcons(dayData.Wx, true) || dayData.Wx}
                                <br />
                                {dayData.MinT}℃-{dayData.MaxT}℃
                              </td>
                            );
                          })}
                        </tr>
                        <tr>
                          <td style={{ backgroundColor: "#f0f0f0" }}>晚上</td>
                          {setWeekNightData(data).map((nightData, index) => {
                            return (
                              <td
                                style={{
                                  backgroundColor: "#f0f0f0",
                                  textAlign: "center",
                                }}
                                key={index}
                              >
                                {weatherIcons(nightData.Wx, false) ||
                                  nightData.Wx}
                                <br />
                                {nightData.MinT}℃-{nightData.MaxT}℃
                              </td>
                            );
                          })}
                        </tr>
                      </>
                    );
                  })}
              </tbody>
            </Table>
          </div>
        </>
      )}
    </>
  );
};

export default Weathers;
