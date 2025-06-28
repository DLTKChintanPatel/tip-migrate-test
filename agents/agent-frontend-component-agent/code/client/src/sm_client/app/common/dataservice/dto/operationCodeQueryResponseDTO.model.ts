import {GOperation} from "../domain/gOperation.model";
import {BaseDTO} from "./baseDTO.model";

export interface OperationCodeQueryResponseDTO extends BaseDTO{
     operationCodeList?: GOperation [];
}
