import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface GetDmEscalationListRequestDTO extends BaseRequestDTO {
     dmsn?: number;
     dmTypeCode?: string;
     nextEscDateFrom?: Date;
     nextEscDateTo?: Date;
     dmStatusList?: string[];
}