import { RequestDTO } from '../dto/requestDTO.model';
export interface SFEDashboardRecentActivityRequestDTO extends RequestDTO {
    loginid?: string;
    businessUnit?: string;
    interval?: string;
}