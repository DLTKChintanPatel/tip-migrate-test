import { CustomElementDTO } from '../dto/customElementDTO.model';
export interface CustomElementCreateRequestDTO extends CustomElementDTO {
    loginId?: string;
    nonUpdateRevision?: boolean;
    assetNumber?: string;
    assetFamily?: string;
}