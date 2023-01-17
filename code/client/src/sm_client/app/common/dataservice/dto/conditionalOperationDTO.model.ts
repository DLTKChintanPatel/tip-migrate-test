import { QueryChoiceDTO } from '../dto/queryChoiceDTO.model';
export interface ConditionalOperationDTO {
    id?: string;
    displayKey?: string;
    opGroupName?: string;
    valueType?: string;
    valueAllowed?: string;
    choices?: QueryChoiceDTO[];
}