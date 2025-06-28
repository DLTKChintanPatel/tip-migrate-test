import { TestInspectComponentsDTO } from '../dto/testInspectComponentsDTO.model';
import { OperationCustomPopupDTO } from '../dto/operationCustomPopupDTO.model';
export interface TestInspectValidationRequestDTO {
    selectedSerials?: string[];
    components?: TestInspectComponentsDTO[];
    workOrder?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    businessUnit?: string;
    masterBusinessUnit?: string;
    retestInsp?: boolean;
    partNumber?: string;
    isPass?: boolean;
    inspectionPartRev?: string;
    toolNums?: string[];
    operationCustomPopupDTO?: OperationCustomPopupDTO;
    fromIframe?: boolean;
    inspectionQty?: number;
    skipPartValidation?: boolean;
    skipSupplierValidation?: boolean;
    skipRetestValidation?: boolean;
    planNumber?: number;
    planRevision?: number;
    goperationHistPk?: number;
    isMultipleDefect?: boolean;
}