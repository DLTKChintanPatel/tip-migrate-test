import { BaseDTO } from '../dto/baseDTO.model';
export interface RiNumCustDataCalcHistDTO extends BaseDTO {
    riNumCustDataCalcHistPk?: number;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    critFk?: number;
    gUiElementsFk?: number;
    elementId?: number;
    businessUnit?: string;
    customDataCalc?: string;
    riNumResultFk?: number;
    moduleName?: string;
}