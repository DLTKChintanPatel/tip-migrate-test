import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeDTO } from '../dto/caTypeDTO.model';
export interface CaTypeUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeRecord?: CaTypeDTO;
    isNew?: boolean;
    useHistory?: boolean;
}