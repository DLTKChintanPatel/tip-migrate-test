import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CharManagementAllBubblesRequestDTO extends BaseRequestDTO {
    gCharManagementPkList?: number[];
}