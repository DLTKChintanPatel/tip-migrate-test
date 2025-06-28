import { RequestDTO } from '../dto/requestDTO.model';
import { ConditionalFormatEmailRecipient } from '../domain/conditionalFormatEmailRecipient.model';
export interface ConditionalFormatSaveRequestDTO extends RequestDTO {
    isNew?: boolean;
    formatName?: string;
    moduleType?: string;
    enabled?: string;
    fillColor?: string;
    textColor?: string;
    sendEmail?: string;
    sendSms?: string;
    recipients?: string;
    conditions?: string;
    conditionalFormatId?: number;
    notifiTemplt?: string;
    recipientList?: ConditionalFormatEmailRecipient[];
}