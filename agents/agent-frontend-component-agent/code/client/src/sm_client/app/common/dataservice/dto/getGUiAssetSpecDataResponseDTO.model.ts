import { BaseDTO } from '../dto/baseDTO.model';
import { GUiAssetSpecData } from '../domain/gUiAssetSpecData.model';
export interface GetGUiAssetSpecDataResponseDTO extends BaseDTO {
    assetSpecData?: GUiAssetSpecData[];
}