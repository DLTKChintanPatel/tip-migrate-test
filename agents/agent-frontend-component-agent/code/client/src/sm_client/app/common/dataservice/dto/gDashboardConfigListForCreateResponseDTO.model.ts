import { BaseDTO } from '../dto/baseDTO.model';
import { GDashboardConfigListForCreateDTO } from '../dto/gDashboardConfigListForCreateDTO.model';
export interface GDashboardConfigListForCreateResponseDTO extends BaseDTO {
    gDashboardConfigList?: GDashboardConfigListForCreateDTO[];
}