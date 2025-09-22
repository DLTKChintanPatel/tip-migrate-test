import { BaseDTO } from '../dto/baseDTO.model';
export interface UserLoginRequestDTO extends BaseDTO {
    loginId?: string;
    password?: string;
    moduleId?: string;
    businessUnit?: string;
    loginSessionID?: string;
    remoteHost?: string;
    samlUser?: boolean;
    signOutFromOtherDevice?: boolean;
}