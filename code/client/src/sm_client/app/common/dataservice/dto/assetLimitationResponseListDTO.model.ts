import { AssetLimitationResponseDTO } from './AssetLimitationResponseDTO.model';
import {BaseDTO} from './baseDTO.model';

export interface AssetLimitationResponseListDTO extends BaseDTO {
    gtToolLimitationsList?: AssetLimitationResponseDTO[];
}