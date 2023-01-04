import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaLetterDTO } from '../dto/caLetterDTO.model';
export interface CaLetterUpdateSaveRequestDTO extends BaseRequestDTO {
    caLetterRecord?: CaLetterDTO;
    isNew?: boolean;
}