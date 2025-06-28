import { BaseDTO } from "./baseDTO.model";

export interface GtIssuedToUpdateResponseDTO extends BaseDTO {
    failsList?: Map<String, Map<String, String>>;
}