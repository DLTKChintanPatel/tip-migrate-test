import { ChClosure } from "../domain/chClosure.model";
import { BaseDTO } from "./baseDTO.model";

export interface ChClsLetterResponseDTO extends BaseDTO {
    chClosure?: ChClosure;
}