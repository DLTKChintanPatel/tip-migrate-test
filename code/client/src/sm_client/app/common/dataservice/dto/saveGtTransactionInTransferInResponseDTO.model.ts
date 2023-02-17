import { BaseDTO } from '../dto/baseDTO.model';
export interface SaveGtTransactionInTransferInResponseDTO extends BaseDTO {
    failsList?: Map<String, Map<String, String>>;
    advisoryList?: Map<String, Map<String, String>>;
}