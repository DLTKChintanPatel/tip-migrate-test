import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmTypeCaRelationRequestDTO extends BaseRequestDTO {
    cmType?: string;
    typeRev?: number;
}