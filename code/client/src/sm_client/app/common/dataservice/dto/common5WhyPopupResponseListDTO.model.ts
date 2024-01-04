import { BaseDTO } from "./baseDTO.model";
import { Common5WhyPopupResponseDTO } from "./common5WhyPopupResponseDTO.model";

export interface Common5WhyPopupResponseListDTO extends BaseDTO {
    whyPopUPList?: Common5WhyPopupResponseDTO[];
}