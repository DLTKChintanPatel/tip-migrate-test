import { BaseDTO } from './baseDTO.model';
import { TmCourseTemplates } from '../domain/tmCourseTemplates.model'; 

export interface TmCourseTemplateListResponseDTO extends BaseDTO {
    tmCourseTemplateList?: TmCourseTemplates[];
}