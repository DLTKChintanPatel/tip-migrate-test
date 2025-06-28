import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcBOMLowerRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    ulPartNumber?: string;
    llPartNumber?: string;
    businessUnit?: string;
}