import {IpFirstReceipt} from "../domain/ipFirstReceipt.model";
import {BaseDTO} from "./baseDTO.model";

export interface IpFaiDetaillistResponseDTO extends BaseDTO{
    faiDetailList ?: IpFirstReceipt[];
}
