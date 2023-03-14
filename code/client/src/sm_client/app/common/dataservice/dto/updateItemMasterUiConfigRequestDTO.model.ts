import { BaseDTO } from '../dto/baseDTO.model';
import { AcItemMasterUiConfig } from '../domain/acItemMasterUiConfig.model';
export interface UpdateItemMasterUiConfigRequestDTO extends BaseDTO {
    itemMasterUiConfig?: AcItemMasterUiConfig;
}