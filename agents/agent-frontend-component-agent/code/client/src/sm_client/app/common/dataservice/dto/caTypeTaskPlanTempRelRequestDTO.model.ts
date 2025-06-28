import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaTypeTaskPlanTempRelRequestDTO extends BaseRequestDTO {
    caType?: string;
    templateName?: string;
}