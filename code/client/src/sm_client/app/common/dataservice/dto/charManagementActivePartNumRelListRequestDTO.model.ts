import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CharManagementActivePartNumRelListRequestDTO extends BaseRequestDTO {
    gCharManagementPkList?: number[];
}