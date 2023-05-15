import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
import { SrReceiver } from '../domain/srReceiver.model';
import { RiTransactDTO } from '../dto/riTransactDTO.model';
import { LinkedNcDTO } from '../dto/linkedNcDTO.model';
export interface RIIdentificationRecordDTO extends BaseDTO {
    riRecord?: RiRecord;
    partIsOnHold?: string;
    partDesc?: string;
    partCriticalityDesc?: string;
    vname?: string;
    contractHeader?: string;
    contractLineItem?: number;
    priorityRating?: string;
    deliveryDateDetail?: SrReceiver[];
    transactList?: RiTransactDTO[];
    linkedNcRecords?: LinkedNcDTO[];
    auditCommentsText?: string;
    traceBySerialNumber?: string;
    modelNumber?: string;
    projectDesc?: string;
    traceByInventoryItemNumber?: string;
    calculatedShelfLifeExpirationDate?: string;
    validationNotRequired?: boolean;
    userAcceptedWarnings?: string[];
    editClosedComment?: string;
}