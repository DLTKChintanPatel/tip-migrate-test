import { UserLoginResponseDTO } from "./userLoginResponseDTO.model";

export interface ItemMasterHoldRequestDTO extends UserLoginResponseDTO {
    partNumber?: string;
    holdCheck?: number;
    holdsn?: number;
}