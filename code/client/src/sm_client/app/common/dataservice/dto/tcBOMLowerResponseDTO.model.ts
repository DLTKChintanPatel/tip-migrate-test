import { BaseDTO } from '../dto/baseDTO.model';
import { SnBomLower } from '../domain/snBomLower.model';
export interface TcBOMLowerResponseDTO extends BaseDTO {
    snBOMLowerList?: SnBomLower[];
}