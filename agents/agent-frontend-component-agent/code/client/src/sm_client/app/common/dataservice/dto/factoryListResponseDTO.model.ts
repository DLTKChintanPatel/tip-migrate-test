import { BaseDTO } from "./baseDTO.model";
import { NcGeneralFactoryDataDTO } from "./ncGeneralFactoryDataDTO.model";

export interface FactoryListResponseDTO extends BaseDTO {
    factoryList?: (NcGeneralFactoryDataDTO)[];
}