import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeDefectLocRelDTO } from '../dto/caTypeDefectLocRelDTO.model';
export interface CaTypeDefectLocRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeDefectLocRelRecord?: CaTypeDefectLocRelDTO;
    isNew?: boolean;
}