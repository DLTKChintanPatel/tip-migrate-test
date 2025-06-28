import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TmPersonnelMasterQueryListRequestDTO extends BaseRequestDTO {
    personnelId?: string;
    loginId?: string;
    businessUnit?: string;
}