import { BaseDTO } from '../dto/baseDTO.model';
export interface IpNumCustDataCalcHistDTO extends BaseDTO {
    ipNumCustDataCalcHistPk?: number;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    critFk?: number;
    gUiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    customDataCalc?: string;
    ipNumResultFk?: number;
    moduleName?: string;
}