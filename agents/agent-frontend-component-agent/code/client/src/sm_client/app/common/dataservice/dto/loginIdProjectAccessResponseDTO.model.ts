import { BaseDTO } from '../dto/baseDTO.model';
import { ProjectAccessLoginIdDTO } from '../dto/projectAccessLoginIdDTO.model';
export interface LoginIdProjectAccessResponseDTO extends BaseDTO {
    projectAccessLoginIdList?: ProjectAccessLoginIdDTO[];
}