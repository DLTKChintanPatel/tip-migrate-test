import { TestInspectValidationRequestDTO } from '../dto/testInspectValidationRequestDTO.model';
import { SpecInstructionsDTO } from '../dto/specInstructionsDTO.model';
import { SnDefectPopupDTO } from '../dto/snDefectPopupDTO.model';
import { CustomElementDataDTO } from '../dto/customElementDataDTO.model';
export interface TestInspectSaveRequestDTO extends TestInspectValidationRequestDTO {
    loginId?: string;
    ncsn?: number;
    workCenter?: string;
    itemMasterPartRev?: string;
    specialInstructions?: SpecInstructionsDTO[];
    snDefectPopupDTO?: SnDefectPopupDTO;
    inspectionQty?: number;
    attachmentGrp?: number;
    isAttachmentRevised?: boolean;
    resultsMemo?: string;
    isFailChain?: boolean;
    needsFailChain?: boolean;
    failureSn?: number;
    failureGrouping?: number;
    failureParent?: number;
    snPopupType?: string;
    customPopupRevision?: number;
    customElementsData?: CustomElementDataDTO[];
    operator?: string;
    fromSFE?: boolean;
    controlMfg?: string;
}