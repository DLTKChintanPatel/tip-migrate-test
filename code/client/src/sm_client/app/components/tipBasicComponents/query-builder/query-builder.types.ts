import { LoginIdSecurityGroupDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model";
import { QSavedQueryDTO } from "src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model";
import { QueryOperationDTO } from "src/sm_client/app/common/dataservice/dto/queryOperationDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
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
}

export type QueryBuilderField = {
    display?: boolean;
    label?: string;
    val?: boolean | string;
    [key: string]: any;
} 

export type ColumnSrcType = {
    columns?: QueryFieldType[];
    quickFields?: QueryFieldType[];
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
    operationValue?: number|string;
    criteriaValue?: number[] | string[];
}

export type QueryBuilderRowType = {
    id?: number;
    type?: string;
    level?: number;
    elements?: TipQaUiElement[];
}

export type QueryLoadParamType = {
    params: QueryBuilderQueryType;
    querySource: QuerySourceType;
}

export interface QueryOperationType extends QueryOperationDTO {
    name?: string;
}

export interface QueryFieldType extends QFieldDTO {
    name?: string;
    group?: string;
}

export interface QueryBuilderSecurityGroupType extends LoginIdSecurityGroupDTO {
    label?: string;
}

export interface QueryBuilderQueryType extends QueryRequestDTO {
    previewQuery?: boolean;
}

export type QuerySourceType = 'QB' | 'QF';
