import { LoginIdSecurityGroupDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model";
import { QSavedQueryDTO } from "src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model";
import { QueryChoiceDTO } from "src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model";
import { QueryOperationDTO } from "src/sm_client/app/common/dataservice/dto/queryOperationDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { QFieldDTO } from "../../../common/dataservice/dto/qFieldDTO.model";
import { TipQaDropDownSelectOptions, TipQaUiElement } from "../tip-qa-ui/tip-qa-ui.types";

export type TipQueryBuilderModuleType = "RI" | "AC" | "AM" | "CA" | "CH" | "DM" | "GT" | "IP" | "NC" | "SN" | "SPC" | "SR" | "TM" 
    | "TCM" | "APQ" | "FME" | "SFE_WO" | "SFE_TI" | "SN_TC" | "SI"| "TM_CLS"| "TM_CTP" | "TM_PTS" | "TM_PM" | "GT_AT"| "GT_MS" 
    | "GT_PR" | "TCM_VIEW_TRANS" | "IM_VIEW_ALLOC" | "SFE_DS_EXP" | "CM" | "RI_M" | "RSK" | "SM" | "TCM_HOST_INV";

export type QueryBuilderConfig = {
    queryType?: TipQueryBuilderModuleType;
    accessName?: string;
    useDefault?: boolean;
    autoLoad?: boolean;
    /**
     * additional fields(checkboxes/dropdowns) that needs to be in the query builder for the screen
     * Each field will have a QueryBuilderField type object and saved against a key
     * Example: Show Task Plan checkbox in APQ
     */
    addCol?: {[key: string]: QueryBuilderField;}
    disableQuickFind?: boolean;
}

export type QueryBuilderField = {
    display?: string|boolean;
    label?: string;
    val?: any;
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
    allowedSecurityGroups?: LoginIdSecurityGroupDTO[];
    details?: QueryDetailsType;
    isReadOnly?: boolean;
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

export type QueryParamsType = {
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

export interface QueryBuilderQueryType extends QueryRequestDTO, PaginatedGridQueryType {
    previewQuery?: boolean;
}

export interface OperationSourceType {
    [key: string]: QueryOperationType[] | string;
}

export interface ValueSourceType {
    [key: string]: QueryChoiceDTO[] | string;
}

export interface PaginatedGridQueryType {
    skipRows?: number;
    takeRows?: number;
    requireTotalCount?: boolean;
    loadOptions?: { [key: string]: string };
    sortValue?: string;
    filterValue?: string;
    exportingData?: boolean;
	isAllDataRequired?: boolean;
}

export type QuerySourceType = 'QB' | 'QF';

export interface SupervisedLoginIdType {
    loginId: string;
    firstName?: string;
    lastName?: string;
    selected?: boolean;
}
