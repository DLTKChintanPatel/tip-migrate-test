import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GdProgramToLogin } from '../domain/gdProgramToLogin.model';
export interface SaveUpdateGdProgramToLoginRequestDTO extends BaseRequestDTO {
    gdProgramToLoginList?: GdProgramToLogin[];
}