import { BaseDTO } from '../dto/baseDTO.model';
export interface SerialNumberRangeResponseDTO extends BaseDTO {
    serialNumbers?: string[];
    messageCode?: number;
    messageText?: string;
}