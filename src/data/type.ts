export type graph= {

    daily:{
        time: string[]
        wave_height_max: number[]
    }

    hourly:{
        wave_height: number[];
        time: string[];
        wind_wave_direction: number[]
    }
}

export type graphMeteo = {
    hourly:{
        weather_code: number[]
    }
}

export type graphTemp = {
    hourly:{
        temperature_2m: number[]
    }
}

export type Prevision4jourmax = {
    daily:{
        weather_code: (number | null)[]
        time: string[]
        sunrise: string[]
        sunset: string[]
        wind_direction_10m_dominant: (number | null)[]
        wind_speed_10m_max: (number | null)[]
        temperature: number
        daylight_duration: number[]
        shortwave_radiation_sum: number[]
        sunshine_duration: number[]
    };
    hourly:{
        temperature_2m: number[]
        weather_code: number[]
        time: string[]  
    }
}

export type City = {
  name: string;
  latitude: number;
  longitude: number;
};

export type CountryProps = {
  classe?: string;
  initialCity?: City;
};


export type WeatherData = {
  current: {
    time: Date;
    temperature: number;
    weatherCode: number;
    windSpeed: number;
    windDirection: number;
  };
  daily: {
    time: Date[];
    weather_code: number[];
    temperatureMax: number[];
    temperatureMin: number[];
  };
};

export type Props = {
  classe?: string;
};

export type Marine = {
  daily: {
    swell_wave_height_max: number[];
    time: string[];
    wave_height_max: number[];
    wind_wave_height_max: number[];
  };
  hourly: {
    wave_height: number[];
    well_wave_height: number[];
    wind_wave_direction: number[];
  };
};