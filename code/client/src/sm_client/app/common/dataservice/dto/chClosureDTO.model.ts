import { ChClosure } from "../domain/chClosure.model";
import { ChBaseDTO } from "./chBaseDTO.model";

export interface ChClosureDTO extends ChBaseDTO {
    chClosure?: ChClosure;
}