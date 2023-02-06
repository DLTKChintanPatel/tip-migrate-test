import { ChSerialProductDTO } from '../dto/chSerialProductDTO.model';
export interface ChSerialProductListDTO {
    chSerialProductList?: ChSerialProductDTO[];
    deleteLetter?: string;
}