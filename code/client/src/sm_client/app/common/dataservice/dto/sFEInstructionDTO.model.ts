import { AttachmentResponseDTO } from '../dto/attachmentResponseDTO.model';
import { CustomElementDTO } from '../dto/customElementDTO.model';
import { GUiCustomRecords } from '../domain/gUiCustomRecords.model';
export interface SFEInstructionDTO {
    attachmentGrp?: number;
    attachmentGrpBusinessUnit?: string;
    memoText?: string;
    attatchment?: AttachmentResponseDTO;
    customElementsData?: CustomElementDTO[];
    customRecordDetail?: GUiCustomRecords;
    snSpecInstructionsPk?: number;
    specInstSn?: number;
    specInstRev?: number;
}