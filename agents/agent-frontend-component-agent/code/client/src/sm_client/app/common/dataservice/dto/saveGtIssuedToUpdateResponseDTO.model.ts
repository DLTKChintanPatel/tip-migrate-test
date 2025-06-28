import { BaseDTO } from '../dto/baseDTO.model';
export interface SaveGtIssuedToUpdateResponseDTO extends BaseDTO {
    failsList?: Map<String, String>;
}