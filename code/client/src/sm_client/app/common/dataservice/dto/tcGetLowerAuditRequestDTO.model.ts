import { RequestDTO } from '../dto/requestDTO.model';
export interface TcGetLowerAuditRequestDTO extends RequestDTO {
    businessUnit?: string;
    ulsn?: number;
    partNumber?: string;
}