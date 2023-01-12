import { TmCourseTemplates } from '../domain/tmCourseTemplates.model';
export interface TmCourseTemplateDTO extends TmCourseTemplates {
    skillLevelDesc?: string;
}