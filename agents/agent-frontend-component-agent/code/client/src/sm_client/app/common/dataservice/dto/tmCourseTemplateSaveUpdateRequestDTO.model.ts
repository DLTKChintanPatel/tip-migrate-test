import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmCourseTemplates } from '../domain/tmCourseTemplates.model';
export interface TmCourseTemplateSaveUpdateRequestDTO extends BaseRequestDTO {
    tmCourseTemplate?: TmCourseTemplates;
    memoTextEdited?: boolean;
    memoText?: string;
}