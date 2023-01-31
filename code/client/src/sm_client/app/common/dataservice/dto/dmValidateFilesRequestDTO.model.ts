import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DmValidateFilesRequestDTO extends BaseRequestDTO {
    attachedDocuments?: string[];
    typeCode?: string;
}