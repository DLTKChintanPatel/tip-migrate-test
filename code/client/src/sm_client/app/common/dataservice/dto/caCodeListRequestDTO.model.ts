import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface CaCodeListRequestDTO extends BaseRequestDTO {
    GCaCodePk?: number;
    correctCode?: string;
    correctLongDesc?: string;
    ncTrace?: string;
    caTrace?: string;
    chTrace?: string;
    appliesToFracas?: string;
    appliestoSpr?: string;
}