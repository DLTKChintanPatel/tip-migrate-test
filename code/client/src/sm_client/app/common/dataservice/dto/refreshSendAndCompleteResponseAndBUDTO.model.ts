import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { BusinessUnitDTO } from '../dto/businessUnitDTO.model';
export interface RefreshSendAndCompleteResponseAndBUDTO extends BaseRequestDTO {
    sendCompleteInspectionEnabled?: string;
    businessUnitObj?: BusinessUnitDTO;
}