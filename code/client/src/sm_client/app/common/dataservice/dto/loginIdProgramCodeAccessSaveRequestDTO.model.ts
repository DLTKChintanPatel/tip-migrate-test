import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { LoginIdProgramCodeAccessSaveUpdateDTO } from '../dto/loginIdProgramCodeAccessSaveUpdateDTO.model';
export interface LoginIdProgramCodeAccessSaveRequestDTO extends BaseRequestDTO {
    programCodeList?: LoginIdProgramCodeAccessSaveUpdateDTO[];
}