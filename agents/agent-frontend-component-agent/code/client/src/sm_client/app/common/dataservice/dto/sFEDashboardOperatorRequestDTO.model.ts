import { RequestDTO } from '../dto/requestDTO.model';
export interface SFEDashboardOperatorRequestDTO extends RequestDTO {
    loginid?: string;
    businessUnit?: string;
    interval?: string;
}