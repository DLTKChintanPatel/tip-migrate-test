import { RecordLockingRequestDTO } from '../dto/recordLockingRequestDTO.model';
export interface MassRecordLockRequestDTO {
    recordLokingList?: RecordLockingRequestDTO[];
    operationType?: string;
}