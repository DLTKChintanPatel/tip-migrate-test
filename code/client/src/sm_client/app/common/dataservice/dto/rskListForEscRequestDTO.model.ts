import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface RskListForEscRequestDTO extends BaseRequestDTO {
    rskNumber?: string
    nextEscDate?: string
    selectedRSKStatus?: string[];
    selectedRSKType?: string[];
}