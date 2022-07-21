import { ChIdentification } from "../domain/chIdentification.model";
import { BaseDTO } from "./baseDTO.model";

export interface ChEscalationListResponseDTO extends BaseDTO {
    escalationList?: ChIdentification[];
}