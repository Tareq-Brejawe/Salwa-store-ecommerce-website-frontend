import { StaticImageData } from "next/image"
type Itmes = {
    header :string,
    Links:string[]
}
export interface Tab {
    id:number,
    title:string,
    itmes:Itmes[],
    images:StaticImageData[],
    MainImage:StaticImageData
}
export interface Footer {
    title:string,
    links:{
        title:string,
        link:string,
    }[]
}
export interface Filter {
    title:string,
    items?:(string|number)[]
}
export interface CountryData {
  name: string;
  code: string;
  cities: string[];
}
export interface Offer {
    title:string,
    img:StaticImageData,
    url:string
}

