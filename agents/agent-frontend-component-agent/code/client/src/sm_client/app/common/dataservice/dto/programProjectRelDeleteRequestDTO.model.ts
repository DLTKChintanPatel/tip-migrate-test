import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProgramProjectRelDeleteRequestDTO extends BaseRequestDTO {
    gprogramProjectRelPk?: number;
    programCode?: string;
}