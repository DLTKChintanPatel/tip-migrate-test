import { BaseDTO } from "./baseDTO.model";
import { CustomElementDTO } from "./customElementDTO.model";

export interface FindCustomElementsResponseDTO extends BaseDTO {
    customElements?: CustomElementDTO[];
    totalCount?: number;
}