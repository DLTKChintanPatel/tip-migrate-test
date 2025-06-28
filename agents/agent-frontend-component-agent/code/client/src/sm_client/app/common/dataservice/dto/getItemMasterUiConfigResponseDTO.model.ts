import { BaseDTO } from '../dto/baseDTO.model';
import { AcItemMasterUiConfig } from '../domain/acItemMasterUiConfig.model';
export interface GetItemMasterUiConfigResponseDTO extends BaseDTO {
    itemMasterUiConfig?: AcItemMasterUiConfig;
}