import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GetItemMasterQueryResponseObject } from '../dto/getItemMasterQueryResponseObject.model';
export interface UpdateTcBomRecordsRequestDTO extends BaseRequestDTO {
    upperLevelPkList?: number[];
    lowerLevelPkList?: number[];
    businessUnit?: string;
    itemMaster?: GetItemMasterQueryResponseObject;
}