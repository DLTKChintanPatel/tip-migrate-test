import { BaseDTO } from "./baseDTO.model";
import { Correct } from "../domain/correct.model";

export interface FindFormCorrectiveActionListResponseDTO extends BaseDTO {
    correctiveActionList?: (Correct)[];
}