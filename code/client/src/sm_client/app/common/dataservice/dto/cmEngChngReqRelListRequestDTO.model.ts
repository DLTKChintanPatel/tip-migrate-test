import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmEngChngReqRelListRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    screenName?: string;
    elementIdList?: number[];
}