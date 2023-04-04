import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtIssuedToUpdateDTO } from '../dto/gtIssuedToUpdateDTO.model';
export interface SaveGtIssuedToUpdateRequestDTO extends BaseRequestDTO {
    transactionList?: GtIssuedToUpdateDTO[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
}