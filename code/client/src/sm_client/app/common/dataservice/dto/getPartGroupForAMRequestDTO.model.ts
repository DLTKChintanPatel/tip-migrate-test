import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface GetPartGroupForAMRequestDTO extends BaseRequestDTO {
    partGroup?: string;
    description?: string;
    businessUnit?: string;
    usingChildren?: boolean;
    queryLbu?: boolean;
}