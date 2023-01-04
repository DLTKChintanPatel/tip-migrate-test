import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormRepairOrderRequestDTO extends BaseRequestDTO {
    repairNumber?: string;
    partNumber?: string;
    partRevision?: string;
    serialNumber?: string;
    problemDescription?: string;
    customerNumber?: string;
    serviceRequestNumber?: string;
    requestType?: string;
    dateCreated?: string;
    dateClosed?: string;
    resolveByDate?: string;
    promiseDate?: string;
    unitOfMeasure?: string;
    quantity?: number;
    qtyReceived?: number;
    qtyShipped?: number;
    qtyInWip?: number;
}