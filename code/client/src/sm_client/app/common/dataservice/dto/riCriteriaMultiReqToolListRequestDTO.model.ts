import { BaseReportDTO } from '../dto/baseReportDTO.model';
import { RiCriteriaReqToolDTO } from '../dto/riCriteriaReqToolDTO.model';
export interface RiCriteriaMultiReqToolListRequestDTO extends BaseReportDTO {
    riCriteriaReqToolDTOList?: RiCriteriaReqToolDTO[];
}