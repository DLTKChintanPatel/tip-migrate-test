import {BaseRequestDTO} from "./baseRequestDTO.model";
import {GSerialAssign} from "../domain/gSerialAssign.model";

export interface InternalCustSerialNumRelUpdateRequestDTO extends BaseRequestDTO{
     gSerialAssignRecord?: GSerialAssign;
     isUpdating ?:  boolean;
     isCreating ?: boolean;
     isDeleting ?: boolean;
     fromScreen ?: string;

}
