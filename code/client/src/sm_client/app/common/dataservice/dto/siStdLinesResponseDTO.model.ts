import { BaseDTO } from '../dto/baseDTO.model';
import { GStandardText } from '../domain/gStandardText.model';
export interface SiStdLinesResponseDTO extends BaseDTO {
    standardTexts?: GStandardText[];
}