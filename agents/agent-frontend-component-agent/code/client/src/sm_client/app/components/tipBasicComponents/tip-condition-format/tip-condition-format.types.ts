import { ConditionalFormat } from "src/sm_client/app/common/dataservice/domain/conditionalFormat.model";
import { ConditionalFieldDTO } from "src/sm_client/app/common/dataservice/dto/conditionalFieldDTO.model";
import { ConditionalFormatEmailRecipientDTO } from "src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model";
import { QueryDetailsType } from "../query-builder/query-builder.types";

export interface ConditionFormatDetailsType extends Omit<QueryDetailsType, "conditions"> {
    conditions?: (ConditionFormatConditionType|ConditionFormatDetailsType)[];
}

export type ConditionFormatConditionType = {
    columnValue?: string;
    operationValue?: string;
    criteriaValue?: number[] | string[];
}
export interface ConditionalFormatItem extends Omit<ConditionalFormat, "conditions"> {
    details?: ConditionFormatDetailsType;
    conditionValue?: string;
    recipientList?: ConditionalFormatEmailRecipientDTO[];
}

export interface ConditionalFieldItem extends Omit<ConditionalFieldDTO, "displayKey"> {
    name: string;
}

export type ConditionFormatParamType = {
    condition?: ConditionalFormatItem;
    type?: ConditionEditType;
    function?: string;
    columns?: ConditionalFieldItem[];

}

export type ConditionFormatColumn = {
    operation?: string;
    columnValue?: string;
}

export type ConditionFormatColumnSrcType = {
    columns?: ConditionalFieldItem[];
    quickFields?: ConditionalFieldItem[];
    [key: string]: any;
}


export type ConditionEditType = "gears" | "mobile";

export type ConditionFormatEvent = {"conditionList": ConditionalFormatItem[]};


