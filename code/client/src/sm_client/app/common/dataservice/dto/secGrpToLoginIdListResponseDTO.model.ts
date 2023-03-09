import { BaseDTO } from '../dto/baseDTO.model';
import { SecGroupLoginRelDTO } from '../dto/secGroupLoginRelDTO.model';
export interface SecGrpToLoginIdListResponseDTO extends BaseDTO {
    loginIdList?: SecGroupLoginRelDTO[];
}