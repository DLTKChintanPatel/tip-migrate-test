import { InspectionCriteriaDTO } from '../dto/inspectionCriteriaDTO.model';
export interface InspectionSaveCritDTO extends InspectionCriteriaDTO {
    isNewCriteriaRow?: boolean;
    isNewMeasurement?: boolean;
    isTextRevised?: boolean;
    isBlankInstRevised?: boolean;
    isSuppressedCriteriaClearing?: boolean;
    newBlankCriteria?: boolean;
    hasBeenOverridden?: boolean;
    overrideComments?: string;
    overrideAttachmentGrp?: number;
    whoApprovedOverride?: string;
    riResultPk?:number;
    isCriteriaDataModified?: boolean;
}
