import { BaseDTO } from '../dto/baseDTO.model';
import { GetItemMasterQueryResponseObject } from '../dto/getItemMasterQueryResponseObject.model';
export interface GetItemMasterQueryResponseDTO extends BaseDTO {
    itemMasterList?: GetItemMasterQueryResponseObject[];
    totalCount?: number;
}