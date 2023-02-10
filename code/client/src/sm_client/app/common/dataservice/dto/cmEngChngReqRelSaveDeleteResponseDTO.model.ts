import { BaseDTO } from '../dto/baseDTO.model';
import { CmEngChngReqRelDTO } from '../domain/cmEngChngReqRelDTO.model';
import { CmRecord } from '../domain/cmRecord.model';
export interface CmEngChngReqRelSaveDeleteResponseDTO extends BaseDTO {
    cmEngChngReqRel?: CmEngChngReqRelDTO;
    cmRecord?: CmRecord;
}