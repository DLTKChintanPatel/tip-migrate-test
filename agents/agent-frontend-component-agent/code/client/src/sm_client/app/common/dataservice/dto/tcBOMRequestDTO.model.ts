import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcBOMRequestDTO extends BaseRequestDTO {
    ulsn?: number;
    rev?: number;
    ulPartNumber?: string;
    bomRevision?: number;
    ulPartRev?: string;
    workOrder?: string;
    bomConfigId?: string;
}