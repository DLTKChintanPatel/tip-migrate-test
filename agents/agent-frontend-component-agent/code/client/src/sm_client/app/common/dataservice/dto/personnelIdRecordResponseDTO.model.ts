import { BaseDTO } from '../dto/baseDTO.model';
import { PersonnelIdResponseDTO } from '../dto/personnelIdResponseDTO.model';
export interface PersonnelIdRecordResponseDTO extends BaseDTO {
    personnelMasterRecord?: PersonnelIdResponseDTO;
}