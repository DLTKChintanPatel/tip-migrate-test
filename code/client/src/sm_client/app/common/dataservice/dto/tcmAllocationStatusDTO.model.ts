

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
}