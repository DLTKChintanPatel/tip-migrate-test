import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMTransactionUpdateLocationCodeDTO extends BaseRequestDTO {
    itemNumber?: string;
    locationCode?: string;
    transactionType?: string;
}