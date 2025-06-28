import { RequestDTO } from '../dto/requestDTO.model';
export interface DashboardUserTrendDeleteRequestDTO extends RequestDTO {
    loginId?: string;
    gDashboardUserWebPk?: number;
    length?: number;
    displayOrder?: number;
}