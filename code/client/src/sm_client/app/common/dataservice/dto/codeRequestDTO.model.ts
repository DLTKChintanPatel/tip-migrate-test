import {BaseRequestDTO} from "./baseRequestDTO.model";
import {STATUS_CODE_TYPE} from "../../../components/common/enums-angular";

export interface CodeRequestDTO extends BaseRequestDTO {
    loginId?: string;
    statusCodeType?: STATUS_CODE_TYPE;
    allowQueryLbuCodeMaint?: string;
    code?: string;
    codeDesc?: string;
    appliesToSupplier?: string;
    appliesToPart?: string;
    appliesToCommodity?: string;
    mrp?: string;
    rstatus?: string; // use in SM > Qualitative Indicator , Supplier Status , Supplier Type
}