import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeCorrectCdRelDTO } from '../dto/caTypeCorrectCdRelDTO.model';
export interface CaTypeCorrectCdRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeCorrectCdRelRecord?: CaTypeCorrectCdRelDTO;
    isNew?: boolean;
}