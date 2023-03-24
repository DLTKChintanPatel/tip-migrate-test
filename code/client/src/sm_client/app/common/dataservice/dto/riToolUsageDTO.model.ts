import { RequestDTO } from '../dto/requestDTO.model';
export interface RiToolUsageDTO extends RequestDTO {
    riResultToolUsagePk?: number;
    usageSn?: number;
    risn?: number;
    toolNum?: string;
    critCode?: string;
    critType?: string;
    critSn?: number;
    loginid?: string;
    dateUsed?: Date;
    businessUnit?: string;
    revision?: number;
    reasonModified?: string;
    toolNumDesc?: string;
    toolFamily?: string;
}