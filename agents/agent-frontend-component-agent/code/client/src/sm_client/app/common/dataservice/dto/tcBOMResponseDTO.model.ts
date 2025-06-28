import { BaseDTO } from '../dto/baseDTO.model';
import { SnBomUpper } from '../domain/snBomUpper.model';
import { SnBomLower } from '../domain/snBomLower.model';
export interface TcBOMResponseDTO extends BaseDTO {
    upperLevel?: SnBomUpper;
    lowerLevels?: SnBomLower[];
}