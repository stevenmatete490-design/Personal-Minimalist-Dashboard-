export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
  city: string;
}

export interface QuoteData {
  text: string;
  author: string;
}
