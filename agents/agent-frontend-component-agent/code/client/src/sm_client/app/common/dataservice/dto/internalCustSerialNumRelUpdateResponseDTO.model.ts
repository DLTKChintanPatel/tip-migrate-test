import {BaseRequestDTO} from "./baseRequestDTO.model";
import {GSerialAssign} from "../domain/gSerialAssign.model";

export interface InternalCustSerialNumRelUpdateResponseDTO extends BaseRequestDTO{
    gSerialAssignRecord ?: GSerialAssign;
    isUpdating ?: boolean;
    isCreating ?: boolean;
     isDeleting ?: boolean;
     fromScreen ?: boolean;
}
