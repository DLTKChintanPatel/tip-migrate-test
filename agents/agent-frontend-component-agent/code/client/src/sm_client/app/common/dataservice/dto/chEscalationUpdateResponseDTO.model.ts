import { ChIdentification } from "../domain/chIdentification.model";
import { BaseDTO } from "./baseDTO.model";


export interface ChEscalationUpdateResponseDTO extends BaseDTO {
    escalation?: ChIdentification;
}