import { BaseDTO } from '../dto/baseDTO.model';
import { SnCustomElementDataDTO } from '../dto/snCustomElementDataDTO.model';
import { SfeBatchRecordsDTO } from '../dto/sfeBatchRecordsDTO.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
export interface CustomElementSaveRequestDto extends BaseDTO {
    customElementsData?: SnCustomElementDataDTO[];
    loginId?: string;
    moduleSn?: number;
    workOrder?: string;
    workCenter?: string;
    operationCode?: string;
    stepOrder?: number;
    operationStatus?: string;
    partNumber?: string;
    moduleType?: string;
    businessUnit?: string;
    moduleFk?: number;
    moduleRev?: number;
    screenName?: string;
    batchRecordDTO?: SfeBatchRecordsDTO;
    customDataEdited?: boolean;
    workOrderSerializable?: boolean;
    groupRecord?: SfeWorkOrderGroups;
    batchNumber?: string;
}