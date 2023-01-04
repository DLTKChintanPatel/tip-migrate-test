import { GStandardDisp } from "../domain/gStandardDisp.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface StandardDispositionUpdateRequestDTO extends BaseRequestDTO{
    dispositionRecord?: GStandardDisp;
    isNew?: boolean;
    textUpdated?: boolean;
    memoText?: string;
    isReactivating?: boolean;
}