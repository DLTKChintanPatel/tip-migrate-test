import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface ChEscalationListRequestDTO extends BaseRequestDTO {
     chType?: string[];
     chnumber?: string;
     nextEscDateFrom?: Date;
     nextEscDateTo?: Date;
     selectedChStatus?: string[];
}