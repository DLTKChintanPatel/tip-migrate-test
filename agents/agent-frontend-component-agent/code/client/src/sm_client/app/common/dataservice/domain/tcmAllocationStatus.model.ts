import { BaseInterface } from "./baseInterface.model";
import { TCMAllocationStatusReasonCode } from "./tcmAllocationStatusReasonCode.model";

export interface TCMAllocationStatus extends BaseInterface {
    tcmAllocStatPk?: number;
    allocStatus?: string;
    description?: string;
    businessUnit?: string;
    author?: string;
    authoredAt?: Date;
    preventMaterialUsage?: any;
    defaultForNewAllocation?: string;
    active?: string;
    hostTransactionTypeId?: string;
    transactionType?: string;
    suppressHostDeAllocation?: any;
    reasonCodeList?: TCMAllocationStatusReasonCode[];
}