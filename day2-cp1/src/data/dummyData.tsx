// Export type dan value secara terpisah untuk clarity
export interface WeatherData {
  id: number;
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

// Dummy data untuk beberapa kota
export const dummyWeatherData: WeatherData[] = [
  {
    id: 1,
    name: "Jakarta",
    main: {
      temp: 32,
      feels_like: 35,
      humidity: 78,
      pressure: 1010,
    },
    weather: [
      {
        main: "Clouds",
        description: "berawan",
        icon: "02d",
      },
    ],
    wind: {
      speed: 3.5,
    },
  },
  {
    id: 2,
    name: "Bandung",
    main: {
      temp: 25,
      feels_like: 27,
      humidity: 82,
      pressure: 1012,
    },
    weather: [
      {
        main: "Rain",
        description: "hujan ringan",
        icon: "10d",
      },
    ],
    wind: {
      speed: 2.1,
    },
  },
  {
    id: 3,
    name: "Surabaya",
    main: {
      temp: 34,
      feels_like: 38,
      humidity: 65,
      pressure: 1008,
    },
    weather: [
      {
        main: "Clear",
        description: "cerah",
        icon: "01d",
      },
    ],
    wind: {
      speed: 4.2,
    },
  },
  {
    id: 4,
    name: "Yogyakarta",
    main: {
      temp: 28,
      feels_like: 31,
      humidity: 75,
      pressure: 1011,
    },
    weather: [
      {
        main: "Thunderstorm",
        description: "badai petir",
        icon: "11d",
      },
    ],
    wind: {
      speed: 5.8,
    },
  },
  {
    id: 5,
    name: "Bali",
    main: {
      temp: 30,
      feels_like: 33,
      humidity: 80,
      pressure: 1013,
    },
    weather: [
      {
        main: "Sunny",
        description: "cerah berawan",
        icon: "02d",
      },
    ],
    wind: {
      speed: 3.0,
    },
  },
];
