import {BaseDTO} from "./baseDTO.model";
import { CmChangeDisposition } from "../domain/cmChangeDisposition.model";

export interface ChangeDispositionUpdateResponseDTO extends BaseDTO {
    changeDispositionRecord?: CmChangeDisposition;
}