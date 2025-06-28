import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetTransactionInFromCustomerListRequestDTO extends BaseRequestDTO {
    gtype?: string;
    stockRoom?: string;
    toolNumList?: string[];
}