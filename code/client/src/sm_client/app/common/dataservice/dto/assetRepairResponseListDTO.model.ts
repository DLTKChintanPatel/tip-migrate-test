import { AssetRepairResponseDTO } from './AssetRepairResponseDTO.model';
import {BaseDTO} from './baseDTO.model';

export interface AssetRepairResponseListDTO extends BaseDTO {
    gtrepair?: AssetRepairResponseDTO;
    gtRepairList?: AssetRepairResponseDTO[];
    failsList?: Map<String, String>;
}