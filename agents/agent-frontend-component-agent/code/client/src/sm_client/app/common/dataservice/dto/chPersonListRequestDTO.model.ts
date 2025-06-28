import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ChPersonListRequestDTO extends BaseRequestDTO {
    orderBy?: string;
    loginid?: string;
    deptNum?: string;
    firstname?: string;
    lastname?: string;
}