import { RequestDTO } from '../dto/requestDTO.model';
export interface removeApprGroupRelRequestDTO extends RequestDTO {
    approvalGroup?: string;
    appliesToModule?: string;
    businessUnit?: string;
    loginid?: string;
}