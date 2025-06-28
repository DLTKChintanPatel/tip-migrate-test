import { BaseDTO } from "./baseDTO.model";
import { GtIssuedToUpdateDTO } from "../dto/gtIssuedToUpdateDTO.model";

export interface GtIssuedToUpdateRequestDTO extends BaseDTO {
    transactionList?: GtIssuedToUpdateDTO[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
    businessUnit?: string;
}