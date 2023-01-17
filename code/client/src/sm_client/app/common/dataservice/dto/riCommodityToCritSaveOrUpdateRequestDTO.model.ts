import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiCommodityToCommonDTO } from '../dto/riCommodityToCommonDTO.model';
export interface RiCommodityToCritSaveOrUpdateRequestDTO extends BaseRequestDTO {
    commRefNum?: string;
    riCommodityToCommList?: RiCommodityToCommonDTO[];
}