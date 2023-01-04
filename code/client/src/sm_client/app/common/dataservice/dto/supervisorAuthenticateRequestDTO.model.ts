import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface SupervisorAuthenticateRequestDTO extends BaseRequestDTO {
    loginId?: string;
    password?: string;
    businessUnit?: string;
    approvalGroup?: string;
    validateSuperviseOverride?: boolean;
}