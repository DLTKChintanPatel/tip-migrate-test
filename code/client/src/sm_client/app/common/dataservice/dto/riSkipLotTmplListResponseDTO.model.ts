import { RiSkipLotTmpl } from "../domain/riSkipLotTmpl.model";
import { BaseDTO } from "./baseDTO.model";


export interface RiSkipLotTmplListResponseDTO extends BaseDTO {
     riSkipLotTmplList?: RiSkipLotTmpl[];
}