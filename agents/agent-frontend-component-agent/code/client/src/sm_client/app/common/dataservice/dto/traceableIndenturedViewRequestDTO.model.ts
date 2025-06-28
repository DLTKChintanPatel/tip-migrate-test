import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TraceableIndenturedViewRequestDTO extends BaseRequestDTO {
    ulsn?: number;
}