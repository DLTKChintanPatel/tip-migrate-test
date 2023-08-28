import { TCMAllocationStatusReasonCode } from "../domain/tcmAllocationStatusReasonCode.model";


export interface TCMAllocationStatusDTO  {
    tcmAllocStatPk?: number;
    allocStatus?: string;
    description?: string;
    businessUnit?: string;
    preventMaterialUsage?: string;
    defaultForNewAlloc?: string;
    revisedBy?: string;
    revisedAt?: Date;
    active?: string;
    hostTransactionTypeId?: string;
    transactionType?: string;
    reactiveWhenDuplicate?: string;
    suppressHostDeAllocation?: string;
    reasonCodeList?: TCMAllocationStatusReasonCode[];
}