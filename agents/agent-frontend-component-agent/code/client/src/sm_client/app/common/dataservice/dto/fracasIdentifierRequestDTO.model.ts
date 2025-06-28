import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FracasIdentifierRequestDTO extends BaseRequestDTO {
    gFracasIdentifierPk?: number;
    fracasIdentifier?: string;
    description?: string;
    reactivating?: boolean;
}