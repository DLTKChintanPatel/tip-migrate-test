import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetTransactionInFromSupplierListRequestDTO extends BaseRequestDTO {
    gtype?: string;
    stockRoom?: string;
    toolNumList?: string[];
}