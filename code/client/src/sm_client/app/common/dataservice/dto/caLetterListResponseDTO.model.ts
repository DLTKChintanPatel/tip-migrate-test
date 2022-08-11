import { BaseDTO } from '../dto/baseDTO.model';
import { CaLetterDTO } from '../dto/caLetterDTO.model';
export interface CaLetterListResponseDTO extends BaseDTO {
    caLetterList?: CaLetterDTO[];
}