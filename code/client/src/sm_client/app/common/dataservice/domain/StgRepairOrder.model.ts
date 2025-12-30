import { StgMasterBase } from '../domain/StgMasterBase.model';
export interface StgRepairOrder extends StgMasterBase {
    repairOrderId?: number;
    repairNumber?: string;
    workOrder?: string;
    partNumber?: string;
    partRevision?: string;
    serialNumber?: string;
    problemDescription?: string;
    customerNumber?: string;
    serviceRequestNumber?: string;
    requestType?: string;
    dateCreated?: Date;
    dateClosed?: Date;
    resolveByDate?: Date;
    promiseDate?: Date;
    quantity?: number;
    unitOfMeasure?: string;
    quantityRcvd?: number;
    quantityShipped?: number;
    quantityInWip?: number;
}