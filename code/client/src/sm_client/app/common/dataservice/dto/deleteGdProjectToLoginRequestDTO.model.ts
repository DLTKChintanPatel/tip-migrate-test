import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GdProjectToLogin } from '../domain/gdProjectToLogin.model';
export interface DeleteGdProjectToLoginRequestDTO extends BaseRequestDTO {
    gdProjectToLogin?: GdProjectToLogin;
}