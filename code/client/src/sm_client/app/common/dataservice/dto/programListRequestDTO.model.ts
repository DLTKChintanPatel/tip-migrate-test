import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ProgramListRequestDTO extends BaseRequestDTO {
    programCode?: string;
    programDesc?: string;
    useProgramMrbAppr?: string;
}