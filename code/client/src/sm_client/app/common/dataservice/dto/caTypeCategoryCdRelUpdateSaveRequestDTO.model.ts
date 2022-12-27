import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeCategoryCdRelDTO } from '../dto/caTypeCategoryCdRelDTO.model';
export interface CaTypeCategoryCdRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeCategoryCdRelRecord?: CaTypeCategoryCdRelDTO;
    isNew?: boolean;
}