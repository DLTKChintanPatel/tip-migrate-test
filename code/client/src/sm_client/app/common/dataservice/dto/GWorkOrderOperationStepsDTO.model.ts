import { GWorkOrderOperationSteps } from "../domain/gWorkOrderOperationSteps.model"

export interface GWorkOrderOperationStepsDTO extends GWorkOrderOperationSteps {
    added?: boolean;
    insertEvent?: number;
}
