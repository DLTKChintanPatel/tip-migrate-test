import { BaseDTO } from '../dto/baseDTO.model';
export interface ValidateSerialNumbersResponseDTO extends BaseDTO {
    serialNumbers?: string[];
    messageCode?: number;
    messageText?: string;
    errorSerial?: string;
    errorPattern?: string;
}