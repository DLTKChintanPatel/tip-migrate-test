import { BaseDTO } from '../dto/baseDTO.model';
export interface PersonnelToDeptNumResponseDTO extends BaseDTO {
    deptNumList?: string[];
}