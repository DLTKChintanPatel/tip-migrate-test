import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetRiCommodityToCommonCritListRequestDTO extends BaseRequestDTO {
    commRefNum?: string;
}