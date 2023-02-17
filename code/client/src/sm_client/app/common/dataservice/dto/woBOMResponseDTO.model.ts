import { BaseDTO } from '../dto/baseDTO.model';
import { SnBomLower } from '../domain/snBomLower.model';
export interface WoBOMResponseDTO extends BaseDTO {
    snBomLower?: SnBomLower[];
}