import { BaseDTO } from '../dto/baseDTO.model';
import { RiCommodityToCommonDTO } from '../dto/riCommodityToCommonDTO.model';
export interface GetRiCommodityToCommonCritListResponseDTO extends BaseDTO {
    riCommodityToCommList?: RiCommodityToCommonDTO[];
}