import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GdProjectToLogin } from '../domain/gdProjectToLogin.model';
export interface SaveUpdateGdProjectToLoginRequestDTO extends BaseRequestDTO {
    gdProjectToLoginList?: GdProjectToLogin[];
}