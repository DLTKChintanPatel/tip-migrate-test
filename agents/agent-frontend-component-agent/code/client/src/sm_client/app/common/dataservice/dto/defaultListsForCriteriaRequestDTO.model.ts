import { BaseDTO } from '../dto/baseDTO.model';
export interface DefaultListsForCriteriaRequestDTO extends BaseDTO {
    appliesToModule?: string;
}