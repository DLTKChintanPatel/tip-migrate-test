import { BaseDTO } from '../dto/baseDTO.model';
export interface SaveGtTransactionInFromCustomerResponseDTO extends BaseDTO {
    failsList?: Map<String, Map<String, String>>;
    advisoryList?: Map<String, Map<String, String>>;
}