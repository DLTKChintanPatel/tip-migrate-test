import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtCheckoutPreventValidInfo } from '../dto/gtCheckoutPreventValidInfo.model';
import { CheckOutToolDisplayMessageDTO } from '../dto/checkOutToolDisplayMessageDTO.model';
export interface GtTransactionOutByEmployeeResponseDTO extends BaseRequestDTO {
    failsList?: Map<String, String>;
    failedToolListForPreventValid?: GtCheckoutPreventValidInfo[];
    checkedOutToolMessageList?: CheckOutToolDisplayMessageDTO[];
}