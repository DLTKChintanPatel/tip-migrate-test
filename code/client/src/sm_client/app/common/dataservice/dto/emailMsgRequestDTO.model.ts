import { BaseDTO } from '../dto/baseDTO.model';
export interface EmailMsgRequestDTO extends BaseDTO {
    businessUnit?: string;
}