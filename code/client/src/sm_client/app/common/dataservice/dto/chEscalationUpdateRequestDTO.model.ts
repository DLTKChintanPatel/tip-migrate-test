import escalation from "src/sm_client/app/components/correctiveAction/caAdministration/caModuleSetup/caType/caNotifications/escalation/escalation";
import { ChIdentification } from "../domain/chIdentification.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface ChEscalationUpdateRequestDTO extends BaseRequestDTO {
    escalation?: ChIdentification
}