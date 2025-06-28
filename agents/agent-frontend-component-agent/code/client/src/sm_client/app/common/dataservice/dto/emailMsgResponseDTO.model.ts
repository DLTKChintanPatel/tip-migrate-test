import { BaseDTO } from '../dto/baseDTO.model';
import { GEmailMsgWeb } from '../domain/gEmailMsgWeb.model';
export interface EmailMsgResponseDTO extends BaseDTO {
    gEmailMsg?: GEmailMsgWeb[];
}