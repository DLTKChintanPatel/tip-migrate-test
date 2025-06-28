import { SourceInspectionCriteriaDTO } from '../dto/sourceInspectionCriteriaDTO.model';
export interface SiInspectionSaveCritDTO extends SourceInspectionCriteriaDTO {
    isNewCriteriaRow?: boolean;
    isNewMeasurement?: boolean;
    isTextRevised?: boolean;
    isBlankInstRevised?: boolean;
    isSuppressedCriteriaClearing?: boolean;
}