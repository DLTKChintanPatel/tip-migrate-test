import { BaseRequestDTO } from './baseRequestDTO.model';

// The corresponding server DTO name is DefectLocationListRequestDTO. 
// In Iframe same DTO is already exist with different fields.
export interface MdDefectLocationListRequestDTO extends BaseRequestDTO {
    defectLocation?: string;
    defectLocDesc?: string;
}