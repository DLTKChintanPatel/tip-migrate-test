import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetTransactionInFromTransferListRequestDTO extends BaseRequestDTO {
    gtype?: string;
    stockRoom?: string;
    toolNumList?: string[];
}