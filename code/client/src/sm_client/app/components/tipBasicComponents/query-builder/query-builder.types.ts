import { LoginIdSecurityGroupDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model";
import { QSavedQueryDTO } from "src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model";
import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { QFieldDTO } from "../../../common/dataservice/dto/qFieldDTO.model";
import { TipQaDropDownSelectOptions, TipQaUiElement } from "../tip-qa-ui/tip-qa-ui.types";

export type TipQueryBuilderModuleType = "RI" | "G" | "AC" | "AM" | "CA" | "CH" | "DM" | "GT" | "IP" | "NC" | "SN" | "SPC" | "SR" | "TM" | "TCM" | "APQ" | "FME" | string;

export type QueryBuilderElement = {
    queryType?: TipQueryBuilderModuleType;
    accessName?: string;
    useDefault?: boolean;
    autoLoad?: boolean;
    addCol?: Map<string, QueryBuilderField>;
    disableQuickFind?: boolean;
    qfQuery?: any;
    loadFunction?: (params?: any, qSource?: string) => void;
    clearFunction?: () => void;
    barCodeHandleMethod?: () => void;
}

export type QueryBuilderField = {
    display?: boolean;
    label?: string;
    val?: boolean | string;
    [key: string]: any;
} 

export type ColumnSrcType = {
    columns?: QFieldDTO[];
    quickFields?: QFieldDTO[];
    [key: string]: any;
}

export type RelationSrcType = {
    relations?: TipQaDropDownSelectOptions[];
    [key: string]: any;
}

export interface QueryRecord extends QSavedQueryDTO {
    savePublicBool?: boolean;
    allowedSecurityGroups?: LoginIdSecurityGroupDTO[];
    isDefault?: TipBooleanType;
    details?: QueryDetailsType;
}

export type QueryDetailsType = {
    relation?: string;
    conditions?: (QueryConditionType|QueryDetailsType)[];
    checkBoxes?: Map<string, TipBooleanType>;
}

export type QueryConditionType = {
    columnValue?: number;
    operationValue?: number;
    criteriaValue?: number[] | string[];
}

export type QueryBuilderRowType = {
    id?: number;
    type?: string;
    level?: number;
    elements?: TipQaUiElement[];
}
