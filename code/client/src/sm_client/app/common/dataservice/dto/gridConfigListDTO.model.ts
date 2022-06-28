import { BaseDTO } from "./baseDTO.model";
import { GridConfigDTO } from "./gridConfigDTO.model";



export interface GridConfigListDTO extends BaseDTO {
     gridConfigs?: GridConfigDTO[];
}