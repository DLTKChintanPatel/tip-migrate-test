
export interface PurchasingDetailReceipt {
    receiverNumber?: string;
    project?: string;
    qtyOrdered?: number;
    qtyDelivered?: number;
    qtyOpen?: number;
    qtyAccepted?: number;
    qtyRejected?: number;
    qtyScrap?: number;
    qtyMrb?: number;
    qtyDestroyed?: number;
    transactionType?: string;
    hostMrpType?: string;
    hostLastImportDate?: string;
    hostOrganization?: string;
    poDistributionId?: number;
    projectId?: number;
    taskId?: number;
    qtyCancelled?: number;
    lotQty?: number;
    inspStatus?: string;
    dateRec?: string;
    poNumber?: string;
    poLine?: number;
}