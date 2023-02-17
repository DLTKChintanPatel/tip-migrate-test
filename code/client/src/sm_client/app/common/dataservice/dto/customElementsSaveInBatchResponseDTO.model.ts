import { BaseDTO } from '../dto/baseDTO.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
export interface CustomElementsSaveInBatchResponseDTO extends BaseDTO {
    success?: boolean;
    updatedGroups?: SfeWorkOrderGroups[];
}