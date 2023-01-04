import { BaseRequestDTO } from "./baseRequestDTO.model";
import { SfeClock } from "../domain/sfeClock.model";
import { UpdateWorkOrderOperationStepsRequestDTO } from "./updateWorkOrderOperationStepsRequestDTO.model";

export interface SaveDataClockOnClockOffRequestDTO extends BaseRequestDTO {
    sfeClock?: SfeClock;
    gWorkOrderStep?: UpdateWorkOrderOperationStepsRequestDTO;
}
