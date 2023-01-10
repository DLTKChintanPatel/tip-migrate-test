import {BaseDTO} from './baseDTO.model';
import {TmCourseTemplates} from '../domain/tmCourseTemplates.model';

export interface TmCourseTemplateResponseDTO extends BaseDTO {
    courseTemplates: TmCourseTemplates[]
}