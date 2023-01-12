import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeProcessCdRelDTO } from '../dto/caTypeProcessCdRelDTO.model';
export interface CaTypeProcessCdRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeProcessCdRelRecord?: CaTypeProcessCdRelDTO;
    isNew?: boolean;
}