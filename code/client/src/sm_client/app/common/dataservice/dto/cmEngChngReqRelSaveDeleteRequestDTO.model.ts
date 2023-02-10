import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmEngChngReqRelDTO } from '../domain/cmEngChngReqRelDTO.model';
export interface CmEngChngReqRelSaveDeleteRequestDTO extends BaseRequestDTO {
    isDeleting?: string;
    cmEngChngReqRel?: CmEngChngReqRelDTO;
}