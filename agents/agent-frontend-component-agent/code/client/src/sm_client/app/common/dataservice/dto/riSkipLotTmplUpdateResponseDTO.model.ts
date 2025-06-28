import { RiSkipLotTmpl } from "../domain/riSkipLotTmpl.model";
import { BaseDTO } from "./baseDTO.model";



export interface RiSkipLotTmplUpdateResponseDTO extends BaseDTO {
      riSkipLotTmplRecord?: RiSkipLotTmpl;
}