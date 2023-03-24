import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SnSpecInstructionsRequestDTO extends BaseRequestDTO {
    revision?: number;
    snsn?: number;
}