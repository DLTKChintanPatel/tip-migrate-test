import { BaseDTO } from '../dto/baseDTO.model';
export interface ServerLogResponseDTO extends BaseDTO {
    logMsg?: string;
    msgId?: number;
}