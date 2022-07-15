import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface FmeListEscalationRequestDTO extends BaseRequestDTO {
     fmeNumber?: string;
     nextEscDate?: Date | string ;
     selectedFMEStatus?: string[];
     selectedFMEType?: string[];
}