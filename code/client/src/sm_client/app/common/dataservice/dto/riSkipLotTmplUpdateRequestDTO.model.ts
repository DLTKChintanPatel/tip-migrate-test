import { RiSkipLotTmpl } from "../domain/riSkipLotTmpl.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface RiSkipLotTmplUpdateRequestDTO extends BaseRequestDTO {
     riSkipLotTmplRecord?: RiSkipLotTmpl;
     isNew?: boolean;
     isReactivating?: boolean;
}