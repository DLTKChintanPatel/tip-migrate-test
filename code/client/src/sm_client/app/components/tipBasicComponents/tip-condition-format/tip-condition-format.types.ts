import { ConditionalFormat } from "src/sm_client/app/common/dataservice/domain/conditionalFormat.model";
import { ConditionalFieldDTO } from "src/sm_client/app/common/dataservice/dto/conditionalFieldDTO.model";
import { ConditionalFormatEmailRecipientDTO } from "src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model";
import { QueryDetailsType } from "../query-builder/query-builder.types";

export interface ConditionalFormatItem extends Omit<ConditionalFormat, "conditions"> {
    details?: QueryDetailsType;
    conditionValue?: string;
    recipientList?: ConditionalFormatEmailRecipientDTO[];
}

export interface ConditionalFieldItem extends Omit<ConditionalFieldDTO, "displayKey"> {
    name: string;
}

export type ConditionFormatEditType = {
    condition?: ConditionalFormatItem;
    type?: EditType;
    function?: string;
}

export type ConditionFormatColumn = {
    operation?: string;
    columnValue?: string;
}

export type EditType = "gears" | "mobile";


