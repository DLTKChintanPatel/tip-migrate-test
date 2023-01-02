import { BaseDTO } from '../dto/baseDTO.model';
import { NcCustomData } from '../domain/ncCustomData.model';
export interface NcCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: NcCustomData[];
}