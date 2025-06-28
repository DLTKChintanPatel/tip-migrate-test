import { OperationCustomPopupField } from '../dto/operationCustomPopupField.model';
export interface OperationCustomPopup {
    enablePopup?: string;
    popupDescription?: string;
    revision?: number;
    numericFields?: OperationCustomPopupField[];
    textFields?: OperationCustomPopupField[];
}