import { BaseDTO } from '../dto/baseDTO.model';
import { ProjectAccessBusinessUnitDTO } from '../dto/projectAccessBusinessUnitDTO.model';
export interface LoginIdProjectAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    projectAccessBusinessUnitList?: ProjectAccessBusinessUnitDTO[];
}