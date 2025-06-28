import { BaseDTO } from '../dto/baseDTO.model';
import { CmEngChngReqRelDTO } from '../domain/cmEngChngReqRelDTO.model';
export interface CmEngChngReqRelListResponseDTO extends BaseDTO {
    cmEngChngReqRelList?: CmEngChngReqRelDTO[];
}