import { MotdQueryResponseDTO } from '../dto/motdQueryResponseDTO.model';
export interface MotdLastReadResponseDTO extends MotdQueryResponseDTO {
    lastMotdSn?: number;
}