import { BaseDTO } from '../dto/baseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
import { GUiCustomRecords } from '../domain/gUiCustomRecords.model';
import { GUiRecordsToElements } from '../domain/gUiRecordsToElements.model';
export interface CustomElementGetResponseDTO extends BaseDTO {
    elements?: CustomElementDTO[];
    customRecordDetail?: GUiCustomRecords;
    gUiRecordsToElements?: GUiRecordsToElements[];
}