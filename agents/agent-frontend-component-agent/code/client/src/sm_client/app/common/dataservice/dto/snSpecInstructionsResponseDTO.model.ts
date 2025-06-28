import { BaseDTO } from '../dto/baseDTO.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
import { GUiCustomRecords } from '../domain/gUiCustomRecords.model';
export interface SnSpecInstructionsResponseDTO extends BaseDTO {
    snSpecInstructionsList?: SnSpecInstructions[];
    snSpecTextHtml?: string;
    attachmentGrpViewableList?: number[];
    attachmentGrpList?: number[];
    elements?: CustomElementDTO[];
    customRecordDetail?: GUiCustomRecords;
}