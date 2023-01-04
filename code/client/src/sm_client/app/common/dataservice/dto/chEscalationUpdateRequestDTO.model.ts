import { ChIdentification } from "../domain/chIdentification.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface ChEscalationUpdateRequestDTO extends BaseRequestDTO {
    escalation?: ChIdentification
}