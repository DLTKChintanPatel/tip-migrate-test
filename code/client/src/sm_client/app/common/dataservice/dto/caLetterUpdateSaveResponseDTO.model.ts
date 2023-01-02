import { BaseDTO } from '../dto/baseDTO.model';
import { CaLetterDTO } from '../dto/caLetterDTO.model';
export interface CaLetterUpdateSaveResponseDTO extends BaseDTO {
    caLetterRecord?: CaLetterDTO;
}