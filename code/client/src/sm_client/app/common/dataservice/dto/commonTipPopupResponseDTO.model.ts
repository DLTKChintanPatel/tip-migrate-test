import { BaseDTO } from '../dto/baseDTO.model';
import { NcCaPopup1DTO } from './ncCaPopup1DTO.model';
export interface CommonTipPopupResponseDTO extends BaseDTO {
    businessUnit: string;
    moduleType: string;
    popupId: string;
    ncCaPopup1List?: NcCaPopup1DTO[];
}