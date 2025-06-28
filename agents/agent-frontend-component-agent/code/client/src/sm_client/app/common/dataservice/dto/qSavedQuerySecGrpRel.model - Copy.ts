import { QueryChoiceDTO } from "./queryChoiceDTO.model";

export interface QueryOperationDTO {
    id?: string;
    displayKey?: string;
    qOpGroupName?: string;
    valueType?: string;
    valueAllowed?: string;
    choices?: Array<QueryChoiceDTO>;
}