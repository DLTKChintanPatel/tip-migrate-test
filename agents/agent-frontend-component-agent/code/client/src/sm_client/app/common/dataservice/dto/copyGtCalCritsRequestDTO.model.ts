import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtCalCritValidateDTO } from '../dto/gtCalCritValidateDTO.model';
export interface CopyGtCalCritsRequestDTO extends BaseRequestDTO {
    criteriaList?: GtCalCritValidateDTO[];
    toolNum?: string;
}