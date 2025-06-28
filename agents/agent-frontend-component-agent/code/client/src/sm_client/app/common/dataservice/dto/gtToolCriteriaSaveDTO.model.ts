import { gtToolCriteriaDTO } from '../dto/gtToolCriteriaDTO.model';
export interface gtToolCriteriaSaveDTO extends gtToolCriteriaDTO {
    isNewCriteriaRow?: boolean;
    isNewMeasurement?: boolean;
    isResultTextRevised?: boolean;
    isInstTextRevised?: boolean;
    isEdited?: boolean;
    hasBeenOverridden?: boolean;
    overrideComments?: string;
    overrideAttachmentGrp?: number;
    whoApprovedOverride?: string;
}