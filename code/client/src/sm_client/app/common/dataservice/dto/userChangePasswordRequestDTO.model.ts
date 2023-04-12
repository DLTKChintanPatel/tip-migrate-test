import { BaseDTO } from '../dto/baseDTO.model';
export interface UserChangePasswordRequestDTO extends BaseDTO {
    loginId?: string;
    password?: string;
    newpassword?: string;
    confirmpassword?: string;
    ssoUser?: boolean;
}