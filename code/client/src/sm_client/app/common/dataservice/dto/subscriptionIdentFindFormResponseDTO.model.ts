import { GSubscriptionIdent } from "../domain/gSubscriptionIdent.model";
import { BaseDTO } from "./baseDTO.model";

export interface SubscriptionIdentFindFormResponseDTO extends BaseDTO {
    subscriptionIdentList?: GSubscriptionIdent[];
}