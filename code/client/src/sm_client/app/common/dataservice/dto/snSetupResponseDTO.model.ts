import {BaseDTO} from "./baseDTO.model";
import {SnSetupDTO} from "./snSetupDTO.model";
export interface snSetupResponseDTO extends BaseDTO {
    snSetup?: SnSetupDTO;
}