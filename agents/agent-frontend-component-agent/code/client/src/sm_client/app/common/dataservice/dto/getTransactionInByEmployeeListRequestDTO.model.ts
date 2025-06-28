import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetTransactionInByEmployeeListRequestDTO extends BaseRequestDTO {
    gtype?: string;
    stockRoom?: string;
    toolNumList?: string[];
}