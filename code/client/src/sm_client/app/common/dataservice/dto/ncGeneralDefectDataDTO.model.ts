import { BaseInterface } from "../domain/baseInterface.model";

export interface NcGeneralDefectDataDTO extends BaseInterface{
    defectCode?: string;
    defLongDesc?: string;
    businessUnit?: string;
}