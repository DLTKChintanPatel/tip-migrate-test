import { BaseDTO } from '../dto/baseDTO.model';
import { IpCommodityToCommonCritResponseDTO } from '../dto/ipCommodityToCommonCritResponseDTO.model';
export interface IpCommodityCodeToCommonCriteriaResponseListDTO extends BaseDTO {
    ipCommodityToCommonCriteriaList?: IpCommodityToCommonCritResponseDTO[];
}