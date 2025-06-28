import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface AmPassFailCodeSaveRequestDTO extends BaseRequestDTO {
    amPfCodesPk?: number;
    pfCode?: string;
    pfCodeDesc?: string;
    pfCodeStatus?: string;
    reactivate?: boolean;
}