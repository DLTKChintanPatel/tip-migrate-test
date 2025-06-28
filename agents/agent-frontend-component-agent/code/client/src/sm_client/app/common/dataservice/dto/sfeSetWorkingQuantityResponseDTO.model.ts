import { BaseDTO } from '../dto/baseDTO.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
import { SfeBatchRecordsDTO } from '../dto/sfeBatchRecordsDTO.model';
export interface SfeSetWorkingQuantityResponseDTO extends BaseDTO {
    sfeWorkOrderGroupList?: SfeWorkOrderGroups[];
    sfeBatchRecordsList?: SfeBatchRecordsDTO[];
}