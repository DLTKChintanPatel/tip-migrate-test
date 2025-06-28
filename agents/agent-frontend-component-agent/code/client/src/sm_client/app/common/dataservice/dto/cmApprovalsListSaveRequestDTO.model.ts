import { CmAppr } from '../domain/cmAppr.model';
import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmApprovalsListSaveRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    cmApprList?: CmAppr[];
}