import { BaseDTO } from '../dto/baseDTO.model';
import { ConditionalFormat } from '../domain/conditionalFormat.model';
import { ConditionalFormatEmailRecipientDTO } from './conditionalFormatEmailRecipientDTO.model';
export interface ConditionalFormatListResultDTO extends BaseDTO {
    list?: ConditionalFormat[];
    recipientList?: Map<string, ConditionalFormatEmailRecipientDTO[]>;
}