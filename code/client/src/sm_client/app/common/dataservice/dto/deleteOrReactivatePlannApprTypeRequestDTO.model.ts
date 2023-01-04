import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface DeleteOrReactivatePlannApprTypeRequestDTO extends BaseRequestDTO {
    plannApprTypePk?: number
}