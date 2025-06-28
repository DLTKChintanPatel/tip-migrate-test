import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeStdLnRelDTO } from '../dto/caTypeStdLnRelDTO.model';
export interface CaTypeStdLnRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeStdLnRelRecord?: CaTypeStdLnRelDTO;
    isNew?: boolean;
}