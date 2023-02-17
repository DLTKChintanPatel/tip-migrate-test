import { BaseDTO } from '../dto/baseDTO.model';
import { BusinessUnitDTO } from '../dto/businessUnitDTO.model';
export interface BusinessUnitListResponseDTO extends BaseDTO {
    businessUnitList?: BusinessUnitDTO[];
}