import { BaseDTO } from '../dto/baseDTO.model';
export interface OtherUserChangePinRequestDTO extends BaseDTO {
    loginId?: string;
    password?: string;
    newPin?: string;
    confirmPin?: string;
    loginIdToChangePin?: string;
    chgPinNextLogin?: string | boolean;
}
