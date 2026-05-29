export interface PaisesResponse {
    png: String;
    svg: String;
    alt: String
}

export interface PaisesCharacter {
    name: String;
    capital: String[];
    alt:String;
}

export interface Options {
    page?: number;
    limit?: number;
}