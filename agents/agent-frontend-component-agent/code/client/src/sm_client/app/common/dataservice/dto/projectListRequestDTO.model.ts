import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProjectListRequestDTO extends BaseRequestDTO {
    project?: string;
    contract?: string;
    priorityRating?: string;
    projectDesc?: string;
}