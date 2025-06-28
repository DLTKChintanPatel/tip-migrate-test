import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GdProjectToLoginListRequestDTO extends BaseRequestDTO {
    project?: string;
}