import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcBOMUpperRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    partNumber?: string;
    businessUnit?: string;
}