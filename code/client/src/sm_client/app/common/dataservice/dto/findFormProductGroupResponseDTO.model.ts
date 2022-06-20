import { BaseDTO } from "./baseDTO.model";
import { ChProductGroup } from "../domain/chProductGroup.model";

export interface FindFormProductGroupResponseDTO extends BaseDTO {
    productGroup?: (ChProductGroup)[];
}