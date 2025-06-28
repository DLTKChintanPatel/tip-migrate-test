import { BaseDTO } from '../dto/baseDTO.model';
import { AmCommToCrit } from '../domain/amCommToCrit.model';
export interface GetAmCommodityCodeToCommonCritListResponseDTO extends BaseDTO {
    commodityToCommonCritList?: AmCommToCrit[];
}