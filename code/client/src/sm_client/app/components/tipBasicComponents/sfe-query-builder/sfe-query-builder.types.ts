import { LoginIdSecurityGroupDTO } from "src/sm_client/app/common/dataservice/dto/loginIdSecurityGroupDTO.model";
import { QSavedQueryDTO } from "src/sm_client/app/common/dataservice/dto/qSavedQueryDTO.model";
import { QueryChoiceDTO } from "src/sm_client/app/common/dataservice/dto/queryChoiceDTO.model";
import { TipBooleanType } from "src/sm_client/app/types/tipBasicTypes";
import { QFieldDTO } from "../../../common/dataservice/dto/qFieldDTO.model";

export type TipSfeQueryBuilderModuleType = "SFE_WO" | "SFE_TI" | "SFE_WO_ROUTE";

export type ColumnSrcType = {
    columns?: QueryFieldType[];
    quickFields?: QueryFieldType[];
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

export interface QueryFieldType extends QFieldDTO {
    name?: string;
    group?: string;
    valAllowed?: string;
    valType?: string;
}

export interface SfeQueryBuilderSecurityGroupType extends LoginIdSecurityGroupDTO {
    label?: string;
}

export interface ValueSourceType {
    [key: string]: QueryChoiceDTO[] | string;
}

export type SfeDefaultQueryType = {
    queryType?: TipSfeQueryBuilderModuleType,
    doRun?: TipBooleanType,
}

export type SfeSaveSessionEvent = {
    queryType?: string,
    groupOp?: string,
}

export type SfeQueryEvent = {
    queryType?: string,
    showGroupOp?: string,
    rStatus?: string,
    conditions?: string,
}