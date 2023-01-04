import { BaseDTO } from "./baseDTO.model";



export interface GridConfigUpdateResponseDTO extends BaseDTO {
    success?: boolean;
    gUserSettingsPk?: number;
}