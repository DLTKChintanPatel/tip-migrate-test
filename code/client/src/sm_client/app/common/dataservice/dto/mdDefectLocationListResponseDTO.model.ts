import { BaseDTO } from './baseDTO.model';
import { NcGeneralDefectLocationDataDTO } from './ncGeneralDefectLocationDataDTO.model';

// The corresponding server DTO name is DefectLocationListResponseDTO. 
// In Iframe same DTO is already exist with different fields.
export interface MdDefectLocationListResponseDTO extends BaseDTO {
    defectLocationList?: (NcGeneralDefectLocationDataDTO) [];
}