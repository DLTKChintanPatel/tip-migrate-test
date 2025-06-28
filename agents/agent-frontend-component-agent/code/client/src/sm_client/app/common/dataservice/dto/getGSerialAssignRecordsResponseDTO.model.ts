import { BaseDTO } from "./baseDTO.model";
import { GSerialAssign } from "../domain/gSerialAssign.model";

export interface GetGSerialAssignRecordsResponseDTO extends BaseDTO {
    gSerialAssignList?: (GSerialAssign)[];
    serializedWorkOrder?: boolean;
    gSerialUnassigned?: (string)[];
    gSerialSelectedList?: (string)[];
}
