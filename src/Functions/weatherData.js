const counties = [
  { countyName: "基隆市", countyNum: 0 },
  { countyName: "臺北市", countyNum: 1 },
  { countyName: "新北市", countyNum: 2 },
  { countyName: "桃園市", countyNum: 3 },
  { countyName: "新竹市", countyNum: 4 },
  { countyName: "新竹縣", countyNum: 5 },
  { countyName: "苗栗縣", countyNum: 6 },
  { countyName: "臺中市", countyNum: 7 },
  { countyName: "彰化縣", countyNum: 8 },
  { countyName: "南投縣", countyNum: 9 },
  { countyName: "雲林縣", countyNum: 10 },
  { countyName: "嘉義市", countyNum: 11 },
  { countyName: "嘉義縣", countyNum: 12 },
  { countyName: "臺南市", countyNum: 13 },
  { countyName: "高雄市", countyNum: 14 },
  { countyName: "屏東縣", countyNum: 15 },
  { countyName: "宜蘭縣", countyNum: 16 },
  { countyName: "花蓮縣", countyNum: 17 },
  { countyName: "臺東縣", countyNum: 18 },
  { countyName: "澎湖縣", countyNum: 19 },
  { countyName: "金門縣", countyNum: 20 },
  { countyName: "連江縣", countyNum: 21 },
];

const elementNames = [
  "Temperature",
  "MaxTemperature",
  "MinTemperature",
  "DewPoint",
  "RelativeHumidity",
  "MaxApparentTemperature",
  "MinApparentTemperature",
  ["MaxComfortIndex", "MaxComfortIndexDescription"],
  ["MinComfortIndex", "MinComfortIndexDescription"],
  ["WindSpeed", "BeaufortScale"],
  "WindDirection",
  "ProbabilityOfPrecipitation",
  ["Weather", "WeatherCode"],
  ["UVIndex", "UVExposureLevel"],
  "WeatherDescription",
];

const countyFilter = (data, area) => {
  if (area === "全臺") {
    return data;
  }
  if (area === "北部") {
    if (data.LocationName === "基隆市") {
      return data;
    }
    if (data.LocationName === "臺北市") {
      return data;
    }
    if (data.LocationName === "新北市") {
      return data;
    }
    if (data.LocationName === "桃園市") {
      return data;
    }
    if (data.LocationName === "新竹市") {
      return data;
    }
    if (data.LocationName === "新竹縣") {
      return data;
    }
    if (data.LocationName === "苗栗縣") {
      return data;
    }
  }
  if (area === "中部") {
    if (data.LocationName === "臺中市") {
      return data;
    }
    if (data.LocationName === "彰化縣") {
      return data;
    }
    if (data.LocationName === "南投縣") {
      return data;
    }
    if (data.LocationName === "雲林縣") {
      return data;
    }
    if (data.LocationName === "嘉義市") {
      return data;
    }
    if (data.LocationName === "嘉義縣") {
      return data;
    }
  }
  if (area === "南部") {
    if (data.LocationName === "臺南市") {
      return data;
    }
    if (data.LocationName === "高雄市") {
      return data;
    }
    if (data.LocationName === "屏東縣") {
      return data;
    }
  }
  if (area === "東部") {
    if (data.LocationName === "宜蘭縣") {
      return data;
    }
    if (data.LocationName === "花蓮縣") {
      return data;
    }
    if (data.LocationName === "臺東縣") {
      return data;
    }
  }
  if (area === "外島") {
    if (data.LocationName === "澎湖縣") {
      return data;
    }
    if (data.LocationName === "金門縣") {
      return data;
    }
    if (data.LocationName === "連江縣") {
      return data;
    }
  }
};

const countySort = (data) => {
  let sorted = [];
  for (let i = 0; i < counties.length; i++) {
    for (let j = 0; j < data.length; j++) {
      if (counties[i].countyName === data[j].LocationName) {
        sorted.push(data[j]);
        break;
      }
    }
  }
  return sorted;
};

const setWeekDayData = (data) => {
  let dayData = [];
  if (data.WeatherElement[0].Time.length % 2 === 1) {
    for (let i = 1; i < data.WeatherElement[0].Time.length; i += 2) {
      dayData.push({
        Wx: data.WeatherElement[12].Time[i].ElementValue[0].Weather,
        MinT: data.WeatherElement[2].Time[i].ElementValue[0].MinTemperature,
        MaxT: data.WeatherElement[1].Time[i].ElementValue[0].MaxTemperature,
      });
    }
  } else if (data.WeatherElement[0].Time.length % 2 === 0) {
    for (let j = 0; j < data.WeatherElement[0].Time.length; j += 2) {
      dayData.push({
        Wx: data.WeatherElement[12].Time[j].ElementValue[0].Weather,
        MinT: data.WeatherElement[2].Time[j].ElementValue[0].MinTemperature,
        MaxT: data.WeatherElement[1].Time[j].ElementValue[0].MaxTemperature,
      });
    }
  }
  return dayData;
};

const setWeekNightData = (data) => {
  let nightData = [];
  if (data.WeatherElement[0].Time.length % 2 === 1) {
    for (let i = 2; i < data.WeatherElement[0].Time.length; i += 2) {
      nightData.push({
        Wx: data.WeatherElement[12].Time[i].ElementValue[0].Weather,
        MinT: data.WeatherElement[2].Time[i].ElementValue[0].MinTemperature,
        MaxT: data.WeatherElement[1].Time[i].ElementValue[0].MaxTemperature,
      });
    }
  } else if (data.WeatherElement[0].Time.length % 2 === 0) {
    for (let j = 1; j < data.WeatherElement[0].Time.length; j += 2) {
      nightData.push({
        Wx: data.WeatherElement[12].Time[j].ElementValue[0].Weather,
        MinT: data.WeatherElement[2].Time[j].ElementValue[0].MinTemperature,
        MaxT: data.WeatherElement[1].Time[j].ElementValue[0].MaxTemperature,
      });
    }
  }
  return nightData;
};

const dayNightData = () => {};

const setCountyDayData = (data, index) => {
  let dayData = [];
  if ([7, 8, 9].includes(index)) {
    if (data.Time.length % 2 === 1) {
      for (let i = 1; i < data.Time.length; i += 2) {
        dayData.push([
          [data.Time[i].ElementValue[0][elementNames[index][0]]],
          [data.Time[i].ElementValue[0][elementNames[index][1]]],
        ]);
      }
      console.log(dayData);
      return dayData;
    } else if (data.Time.length % 2 === 0) {
      for (let j = 0; j < data.Time.length; j += 2) {
        dayData.push([
          [data.Time[j].ElementValue[0][elementNames[index][0]]],
          [data.Time[j].ElementValue[0][elementNames[index][1]]],
        ]);
      }
      console.log(dayData);
      return dayData;
    }
  }
  if (index === 12) {
    if (data.Time.length % 2 === 1) {
      for (let i = 1; i < data.Time.length; i += 2) {
        dayData.push([[data.Time[i].ElementValue[0][elementNames[index][0]]]]);
      }
      console.log(dayData);
      return dayData;
    } else if (data.Time.length % 2 === 0) {
      for (let j = 0; j < data.Time.length; j += 2) {
        dayData.push([[data.Time[j].ElementValue[0][elementNames[index][0]]]]);
      }
      console.log(dayData);
      return dayData;
    }
  }
  if (index === 13) {
    for (let k = 0; k < data.Time.length; k++) {
      dayData.push([
        [data.Time[k].ElementValue[0][elementNames[index][0]]],
        [data.Time[k].ElementValue[0][elementNames[index][1]]],
      ]);
    }
    console.log(dayData);
    return dayData;
  }
  if (data.Time.length % 2 === 1) {
    for (let i = 1; i < data.Time.length; i += 2) {
      dayData.push([data.Time[i].ElementValue[0][elementNames[index]]]);
    }
    console.log(dayData);
    return dayData;
  } else if (data.Time.length % 2 === 0) {
    for (let j = 0; j < data.Time.length; j += 2) {
      dayData.push([data.Time[j].ElementValue[0][elementNames[index]]]);
    }
    console.log(dayData);
    return dayData;
  }
};

export {
  counties,
  elementNames,
  countySort,
  countyFilter,
  setWeekDayData,
  setWeekNightData,
  setCountyDayData,
};
