import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GdProgramToLoginListRequestDTO extends BaseRequestDTO {
    programCode?: string;
}