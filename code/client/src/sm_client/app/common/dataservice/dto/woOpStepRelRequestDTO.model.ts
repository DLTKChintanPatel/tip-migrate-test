import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WoOpStepRelRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    routeRev?: number;
    launchExternalTypeList?: string[];
}