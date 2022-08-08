import { BaseDTO } from '../dto/baseDTO.model';
import { GTaskPlanTemplateLowerDetailsDTO } from '../dto/gTaskPlanTemplateLowerDetailsDTO.model';
export interface GTaskPlanTemplateLowerListResponseDTO extends BaseDTO {
    lowerTemplateList?: GTaskPlanTemplateLowerDetailsDTO[];
    isNew?: boolean;
    isDeleting?: boolean;
    isDuplicate?: boolean;
    multipleInsert?: boolean;
    businessUnit?: string;
    templateText?: string;
    templateTextUpdated?: boolean;
    appliesTo?: string;
}