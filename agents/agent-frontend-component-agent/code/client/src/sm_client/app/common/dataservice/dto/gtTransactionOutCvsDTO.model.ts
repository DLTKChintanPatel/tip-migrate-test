import { GtTransactionOutCvsListDTO } from '../dto/gtTransactionOutCvsListDTO.model';
export interface GtTransactionOutCvsDTO {
    toolNum?: string;
    lastCalDate?: string;
    calDueDate?: string;
    locationCode?: string;
    labelType?: string;
    cvsList?: GtTransactionOutCvsListDTO[];
}