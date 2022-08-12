import { BaseDTO } from '../dto/baseDTO.model';
import { CaStdLines } from '../domain/caStdLines.model';
export interface CaStdLinesResponseDTO extends BaseDTO {
    standardTexts?: CaStdLines[];
}