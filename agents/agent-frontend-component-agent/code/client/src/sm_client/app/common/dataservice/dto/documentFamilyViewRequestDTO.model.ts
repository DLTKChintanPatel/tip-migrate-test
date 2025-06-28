import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DocumentFamilyViewRequestDTO extends BaseRequestDTO {
    dmsn?: number;
    showAll?: boolean;
    unAuthorizedDmViewer?: Boolean;
    fromRelDocScreen?: boolean;
}