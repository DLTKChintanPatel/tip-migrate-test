import { BaseDTO } from '../dto/baseDTO.model';
import { Ca6MPopupDTO } from '../dto/ca6MPopupDTO.model';
import { Ca6MPopup } from '../domain/ca6MPopup.model';
export interface Ca6MPopupDataDTO extends BaseDTO {
    ca6MPopupCodes?: Ca6MPopupDTO[];
    ca6MPopupData?: Ca6MPopup;
}