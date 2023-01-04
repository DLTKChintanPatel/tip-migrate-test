import { CmChangeDisposition } from "../domain/cmChangeDisposition.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ChangeDispositionListRequestDTO extends BaseRequestDTO {
    changeDisposition?: string;
    changeDispositionDesc?: string;
}