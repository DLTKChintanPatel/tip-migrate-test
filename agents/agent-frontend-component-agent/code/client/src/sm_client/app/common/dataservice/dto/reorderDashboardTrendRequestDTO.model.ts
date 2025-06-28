import { RequestDTO } from '../dto/requestDTO.model';
export interface ReorderDashboardTrendRequestDTO extends RequestDTO {
    loginId?: string;
    toIndex?: number;
    fromIndex?: number;
}