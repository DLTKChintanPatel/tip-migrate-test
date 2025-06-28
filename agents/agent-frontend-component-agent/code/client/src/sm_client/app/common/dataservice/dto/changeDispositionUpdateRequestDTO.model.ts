import { CmChangeDisposition } from "../domain/cmChangeDisposition.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ChangeDispositionUpdateRequestDTO extends BaseRequestDTO {
    changeDispositionRecord?: CmChangeDisposition;
    isNew?: boolean;
    isReactivating?: boolean;
}