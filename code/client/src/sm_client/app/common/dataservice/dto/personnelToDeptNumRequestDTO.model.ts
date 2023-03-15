import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface PersonnelToDeptNumRequestDTO extends BaseRequestDTO {
    personnelId?: string;
    businessUnit?: string;
}