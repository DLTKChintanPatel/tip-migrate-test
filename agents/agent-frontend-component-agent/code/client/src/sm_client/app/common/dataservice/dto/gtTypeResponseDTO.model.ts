import { GtType } from "../domain/gtType.model";
import { GtTypeHist } from "../domain/gtTypeHist.model";
import { BaseDTO } from "./baseDTO.model";



export interface GtTypeResponseDTO extends BaseDTO {
     gtType?: GtType;
     gtTypeList?: GtType[];
     gtTypeHist?: GtTypeHist;
     gtTypeHistList?: GtTypeHist[];
}