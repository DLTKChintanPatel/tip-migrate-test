import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeTypeCaRelationRequestDTO extends BaseRequestDTO {
    fmeType?: string;
    fmeTypeRev?: number;
}