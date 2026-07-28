import {currencyApi} from "../axios";
import { currencyAPI } from "./axios";

export const getExchanceRates = async() =>{
    const response = await currencyAPI.get(`/latest/${base}`);

    return response.data.rates;

};



