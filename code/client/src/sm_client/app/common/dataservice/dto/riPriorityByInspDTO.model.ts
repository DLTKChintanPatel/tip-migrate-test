import { BaseInterface } from "../domain/baseInterface.model";

export interface RiPriorityByInspDTO extends BaseInterface {
    inspPriority?: string;
    receiverNum?: string;
    poNumber?: string;
    lineNumber?: number;
    lotQty?: number;
    location?: string;
    partNumber?: string;
    supplier?: string;
    supplierName?: string;
    dueDate?: string;
    dateRec?: string;
    inspStatus?: string;
    wdsProject?: string;
    siteCode?: string;
    risn?: number
    businessUnit?: string;
}