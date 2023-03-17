import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CharManagementDrawingUploadRequestDTO extends BaseRequestDTO {
    charManagementPk?: number;
    fileName?: string;
}