
import { GProject } from '../domain/gProject.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ProjectUpdateRequestDTO extends BaseRequestDTO {
    contract?: GProject;
    isNew?: boolean;
}