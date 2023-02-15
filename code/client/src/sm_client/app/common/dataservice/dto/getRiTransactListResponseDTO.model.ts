import { RiTransact } from "../domain/riTransact.model";
import { BaseDTO } from "./baseDTO.model";

export interface GetRiTransactListResponseDTO extends BaseDTO {
    riTransactList?: RiTransact[];
}