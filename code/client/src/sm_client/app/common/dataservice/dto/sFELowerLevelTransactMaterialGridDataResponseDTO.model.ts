import { BaseDTO } from '../dto/baseDTO.model';
import { SnTransactMaterialGridDataDTO } from '../dto/snTransactMaterialGridDataDTO.model';
import { GLotTransactMaterialGridDataDTO } from '../dto/gLotTransactMaterialGridDataDTO.model';
import { WoPickListTransactMaterialGridDataDTO } from '../dto/woPickListTransactMaterialGridDataDTO.model';
export interface SFELowerLevelTransactMaterialGridDataResponseDTO extends BaseDTO {
    snTransactMaterialGridDataList?: SnTransactMaterialGridDataDTO[];
    gLotTransactMaterialGridDataList?: GLotTransactMaterialGridDataDTO[];
    woPickListTransactMaterialGridDataList?: WoPickListTransactMaterialGridDataDTO[];
}