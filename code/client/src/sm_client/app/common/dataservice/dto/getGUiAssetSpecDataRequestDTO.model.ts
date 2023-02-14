import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetGUiAssetSpecDataRequestDTO extends BaseRequestDTO {
    GUiCustomRecordsPk?: number;
    GUiElementsId?: number;
    screenName?: string;
    businessUnit?: string;
}