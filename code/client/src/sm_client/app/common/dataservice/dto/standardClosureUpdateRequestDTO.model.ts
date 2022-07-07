import { GStandardClosure } from "../domain/gStandardClosure.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface StandardClosureUpdateRequestDTO extends BaseRequestDTO{
    closureRecord?: GStandardClosure;
    isNew?: boolean;
    textUpdated?: boolean;
    memoText?: string;
    isReactivating?: boolean;
}