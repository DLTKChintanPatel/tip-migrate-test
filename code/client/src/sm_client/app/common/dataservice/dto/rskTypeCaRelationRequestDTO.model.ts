import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskTypeCaRelationRequestDTO extends BaseRequestDTO {
    rskType?: string;
    rskTypeRev?: number;
    maxRiskImpact?: string;
}