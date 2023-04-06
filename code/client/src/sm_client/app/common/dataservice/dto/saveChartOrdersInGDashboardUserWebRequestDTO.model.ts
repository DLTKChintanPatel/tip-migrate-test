import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SaveChartOrdersInGDashboardUserWebRequestDTO extends BaseRequestDTO {
    loginId?: string;
    chartIdsToOrders?: Map<number,number>;
}