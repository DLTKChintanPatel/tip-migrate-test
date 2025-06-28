import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CharManagementDataRequestDTO extends BaseRequestDTO {
    charManagementPk?: number;
    moduleType?: string;
}