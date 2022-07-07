import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface RiSkipLotTmplListRequestDTO extends BaseRequestDTO {
     partGroup?: string;
     skipFrequency?: number;
     overrideDays?: number;
     qualLotsReq?: number;
     RStatus?: string;
}