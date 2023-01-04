import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeCauseCdRelDTO } from '../dto/caTypeCauseCdRelDTO.model';
export interface CaTypeCauseCdRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeCauseCdRelRecord?: CaTypeCauseCdRelDTO;
    isNew?: boolean;
}