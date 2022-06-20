import { AssetStatusResponseDTO } from './assetStatusResponseDTO.model';
import { BaseDTO } from './baseDTO.model';


export interface AssetStatusResponseListDTO extends BaseDTO {
    gtAssetStatusQueryScreen?: (AssetStatusResponseDTO)[];
}