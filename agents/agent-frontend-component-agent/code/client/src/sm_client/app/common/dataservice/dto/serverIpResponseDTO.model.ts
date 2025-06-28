import { BaseDTO } from '../dto/baseDTO.model';
export interface ServerIpResponseDTO extends BaseDTO {
    ipAddress?: string;
    port?: number;
    name?: string;
}