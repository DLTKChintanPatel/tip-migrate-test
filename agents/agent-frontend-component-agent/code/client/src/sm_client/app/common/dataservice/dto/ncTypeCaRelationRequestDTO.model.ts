import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcTypeCaRelationRequestDTO extends BaseRequestDTO {
    ncType?: string;
    ncTypeRev?: number;
}