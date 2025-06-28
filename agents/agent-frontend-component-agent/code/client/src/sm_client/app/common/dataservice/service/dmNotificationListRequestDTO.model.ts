import { BaseDTO } from '../dto/baseDTO.model';
export interface DmNotificationListRequestDTO extends BaseDTO {
    docRev?: string;
    businessUnit?: string;
    dmsn?: number;
}