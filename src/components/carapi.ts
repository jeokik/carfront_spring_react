// catapi.ts 
//import { CarResponse, Car, CarEntry }  from '../types';
import axios, { type AxiosRequestConfig } from 'axios';

export type Car = {
  brand: string;
  model: string;
  color: string;
  registrationNumber: string;
  modelYear: number;
  price: number;
}

export type CarResponse = {
  brand: string;
  model: string;
  color: string;
  registrationNumber: string;
  modelYear: number;
  price: number;
  _links: {
    self: {
      href: string;
    },
    car: {
      href: string;
    },
    owner: {
      href: string;
    }
  };
}

export type CarEntry = {
  car: Car;
  url: string;
}

const getAxiosConfig = (): AxiosRequestConfig => {
  const token = sessionStorage.getItem("jwt");
  return {
    headers: {'Authorization': token, 'Content-Type': 'application/json' },
  };
}

export const getCars = async (): Promise<CarResponse[]> => {
//  const token = sessionStorage.getItem("jwt");
//  console.log("JWT =", token);
  const response = await axios.get( `${import.meta.env.VITE_API_URL}/api/cars`, getAxiosConfig() );
  return response.data._embedded.cars;
}

export const deleteCar = async (link: string): Promise<CarResponse> => {
  const response = await axios.delete(link, getAxiosConfig());
  return response.data
}

export const addCar = async (car: Car): Promise<CarResponse> => {
  const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/cars`, car, getAxiosConfig() );
  return response.data;
}

export const updateCar = async (carEntry: CarEntry): Promise<CarResponse> => {
  const response = await axios.put(carEntry.url, carEntry.car, getAxiosConfig() );
  return response.data;
}
