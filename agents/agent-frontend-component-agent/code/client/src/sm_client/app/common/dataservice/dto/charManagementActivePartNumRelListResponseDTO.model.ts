import { BaseDTO } from '../dto/baseDTO.model';
import { GCharMngmntPartNumRel } from '../domain/gCharMngmntPartNumRel.model';
export interface CharManagementActivePartNumRelListResponseDTO extends BaseDTO {
    activePartNumRelList?: GCharMngmntPartNumRel[];
}