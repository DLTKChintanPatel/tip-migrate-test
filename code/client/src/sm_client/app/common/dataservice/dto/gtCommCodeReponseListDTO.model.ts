import { BaseDTO } from "./baseDTO.model";
import { GtCommCodeReponseDTO } from "./gtCommCodeReponseDTO.model";



export interface GtCommCodeReponseListDTO extends BaseDTO {
    gtCommCodeList?: GtCommCodeReponseDTO[];
}