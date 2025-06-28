import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface BaseCursorRequestDTO extends BaseRequestDTO {
    skipRows?: number;
    takeRows?: number;
    requireTotalCount?: boolean;
}