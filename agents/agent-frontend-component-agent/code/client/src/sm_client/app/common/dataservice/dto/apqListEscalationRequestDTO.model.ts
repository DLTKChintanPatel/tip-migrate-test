import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface ApqListEscalationRequestDTO extends BaseRequestDTO {
      apqNumber?: string;
      nextEscDate?: Date | string;
      selectedAPQStatus?: string[];
      selectedAPQType?: string[];
}