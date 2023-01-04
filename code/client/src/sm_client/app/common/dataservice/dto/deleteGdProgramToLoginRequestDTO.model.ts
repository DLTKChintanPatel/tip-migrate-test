import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GdProgramToLogin } from '../domain/gdProgramToLogin.model';
export interface DeleteGdProgramToLoginRequestDTO extends BaseRequestDTO {
    gdProgramToLogin?: GdProgramToLogin;
}