import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface GetAssetStatusListRequestDTO extends BaseRequestDTO {
    isToolRecording?: boolean;
}