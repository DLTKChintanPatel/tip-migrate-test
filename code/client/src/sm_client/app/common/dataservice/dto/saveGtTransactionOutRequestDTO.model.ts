import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CheckOutByEmpScreenInfoObj } from '../dto/checkOutByEmpScreenInfoObj.model';
import { CheckOutToSupScreenInfoObj } from '../dto/checkOutToSupScreenInfoObj.model';
import { CheckOutToCustScreenInfoObj } from '../dto/checkOutToCustScreenInfoObj.model';
import { CheckOutToTransScreenInfoObj } from '../dto/checkOutToTransScreenInfoObj.model';
export interface SaveGtTransactionOutRequestDTO extends BaseRequestDTO {
    transactionToolList?: string[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
    empSupervisor?: string;
    employeeScreenInfo?: CheckOutByEmpScreenInfoObj;
    supplierScreenInfo?: CheckOutToSupScreenInfoObj;
    customerScreenInfo?: CheckOutToCustScreenInfoObj;
    transferScreenInfo?: CheckOutToTransScreenInfoObj;
    continueCheckOut?: boolean;
    assetValidationAccepted?: boolean;
}