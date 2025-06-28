import { SfeBatchRecords } from '../domain/sfeBatchRecords.model';
import { SfeBatchToSerialNums } from '../domain/sfeBatchToSerialNums.model';
export interface SfeBatchRecordsDTO {
    batchReocord?: SfeBatchRecords;
    serialNumbersAssociatedToBatch?: SfeBatchToSerialNums[];
    isNewBatch?: boolean;
    operationTimeLapseDataPk?: number;
    opCollectionBatchNumber?: string;
}