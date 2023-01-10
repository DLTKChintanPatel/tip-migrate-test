import { BaseDTO } from '../dto/baseDTO.model';
import { TmCourseTemplateDTO } from '../dto/tmCourseTemplateDTO.model';
export interface TmCourseTemplateSaveUpdateResponseDTO extends BaseDTO {
    tmCourseTemplate?: TmCourseTemplateDTO;
    tmSetupValidationFailed?: boolean;
}