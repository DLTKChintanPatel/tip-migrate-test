import { BaseDTO } from '../dto/baseDTO.model';
export interface GtTransactionInByEmployeeResponseDTO extends BaseDTO {
    failsList?: Map<String, Map<String, String>>;
    advisoryList?: Map<String, Map<String, String>>;
}