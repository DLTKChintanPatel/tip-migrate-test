import { UserChangePasswordRequestDTO } from '../dto/userChangePasswordRequestDTO.model';
export interface OtherUserChangePasswordRequestDTO extends UserChangePasswordRequestDTO {
    loginIdToChangePassword?: string;
    chgPwNextLogin?: string | boolean;
}