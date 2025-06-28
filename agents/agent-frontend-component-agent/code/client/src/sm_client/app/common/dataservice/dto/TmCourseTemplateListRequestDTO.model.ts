import { BaseRequestDTO } from './baseRequestDTO.model';

export interface TmCourseTemplateListRequestDTO extends BaseRequestDTO {
    courseId?: string;
    courseDesc?: string;
}