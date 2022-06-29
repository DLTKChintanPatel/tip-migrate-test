import { GRouteOperationStepsDetails } from "../domain/gRouteOperationStepsDetails.model";
import { BaseDTO } from "./baseDTO.model";

export interface GetRouteOperationStepsForMassUpdateReponseDTO extends BaseDTO {
    routeOperationStepList?: (GRouteOperationStepsDetails)[];
}