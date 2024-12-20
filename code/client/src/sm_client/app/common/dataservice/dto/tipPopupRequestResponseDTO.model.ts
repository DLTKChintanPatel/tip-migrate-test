import { BaseDTO } from '../dto/baseDTO.model';

export interface TipPopupRequestResponseDTO extends BaseDTO {
    moduleType?: string;
    popupId?: number;
    containsDefault?: boolean;
}
