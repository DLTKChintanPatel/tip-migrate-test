import { BaseDTO } from '../dto/baseDTO.model';
import { GtCheckoutPreventValidInfo } from '../dto/gtCheckoutPreventValidInfo.model';
import { CheckOutToolDisplayMessageDTO } from '../dto/checkOutToolDisplayMessageDTO.model';
export interface GtTransactionOutToCustResponseDTO extends BaseDTO {
    failsList?: Map<String, String>;
    failedToolListForPreventValid?: GtCheckoutPreventValidInfo[];
    checkedOutToolMessageList?: CheckOutToolDisplayMessageDTO[];
    dateSent?: string;
    dateOfExpectedReturn?: string;
}