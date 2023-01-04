import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface TmEscalationRequestDTO extends BaseRequestDTO {
     skillLevel?: string;
     loginid?: string;
     nextEscDateFrom?: Date;
     nextEscDateTo?: Date;
}