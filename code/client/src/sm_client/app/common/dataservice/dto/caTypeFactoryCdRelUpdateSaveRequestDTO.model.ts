import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeFactoryCdRelDTO } from '../dto/caTypeFactoryCdRelDTO.model';
export interface CaTypeFactoryCdRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeFactoryCdRelRecord?: CaTypeFactoryCdRelDTO;
    isNew?: boolean;
}