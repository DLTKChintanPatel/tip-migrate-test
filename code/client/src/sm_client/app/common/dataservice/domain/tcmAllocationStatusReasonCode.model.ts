import { BaseInterface } from "./baseInterface.model";

export interface TCMAllocationStatusReasonCode extends BaseInterface {
    tcmAllocStatReasonCodePk?: number;
    reasonCode?: string;
    businessUnit?: string;
    allocationStatus?: string;
}