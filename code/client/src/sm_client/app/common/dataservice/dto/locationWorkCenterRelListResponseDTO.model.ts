import { BaseDTO } from '../dto/baseDTO.model';
import { LocationWorkCenterRelDTO } from '../dto/locationWorkCenterRelDTO.model';
export interface LocationWorkCenterRelListResponseDTO extends BaseDTO {
    locationWorkCenterRelList?: LocationWorkCenterRelDTO[];
    duplicateWorkCenterList?: string[];
}