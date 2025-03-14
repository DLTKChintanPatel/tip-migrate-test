import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypesRequestDTO extends BaseRequestDTO {
    moduleCode?: string;
    typeCode?: string;
    typeRev?: number;
    maxRiskImpact?: string;
}