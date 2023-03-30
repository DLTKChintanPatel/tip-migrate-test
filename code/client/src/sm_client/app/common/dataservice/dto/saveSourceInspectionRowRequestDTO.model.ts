import { UserLoginResponseDTO } from '../dto/userLoginResponseDTO.model';
import { SiInspectionSaveCritDTO } from '../dto/siInspectionSaveCritDTO.model';
import { SiSerialNumberSaveDTO } from '../dto/siSerialNumberSaveDTO.model';
export interface SaveSourceInspectionRowRequestDTO extends UserLoginResponseDTO {
    risn?: number;
    isCompleting?: boolean;
    isSaving?: boolean;
    isCriteriaRowSaving?: boolean;
    inspStatus?: string;
    qtyAccepted?: number;
    qtyRejected?: number;
    qtyMrb?: number;
    whoModified?: string;
    dateModified?: string;
    hostOrderNumber?: string;
    riCrit?: SiInspectionSaveCritDTO[];
    serialNumbers?: SiSerialNumberSaveDTO[];
    inspBy?: string;
    supplier?: string;
    isInspectorRemarksRevised?: string;
    inspectorRemarks?: string;
    isInspectorRemarksAttachmentRevised?: string;
    inspectorRemarksAttachmentGrp?: number;
}