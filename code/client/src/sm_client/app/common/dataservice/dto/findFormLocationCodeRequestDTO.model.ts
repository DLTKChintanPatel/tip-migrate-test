import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormLocationCodeRequestDTO extends BaseRequestDTO {
    description?: string;
    locationCode?: string;
    moduleType?: string;
    primaryContact?: string;
    secondaryContact?: string;
    alternateContact?: string;
    useContractToLocation?: string;
    contract?: string;
}