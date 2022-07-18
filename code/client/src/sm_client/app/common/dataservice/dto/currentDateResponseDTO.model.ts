import { BaseDTO } from "./baseDTO.model";

export interface CurrentDateResponseDTO extends BaseDTO {
    currentDate?: Date;
}
