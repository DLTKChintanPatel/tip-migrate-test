import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ToolNumLookUpRequestDTO extends BaseRequestDTO {
    toolNum?: string;
}