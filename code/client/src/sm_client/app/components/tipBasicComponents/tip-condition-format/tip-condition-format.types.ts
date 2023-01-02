import { ConditionalFormat } from "src/sm_client/app/common/dataservice/domain/conditionalFormat.model";
import { ConditionalFieldDTO } from "src/sm_client/app/common/dataservice/dto/conditionalFieldDTO.model";
import { ConditionalFormatEmailRecipientDTO } from "src/sm_client/app/common/dataservice/dto/conditionalFormatEmailRecipientDTO.model";

export interface ConditionalFormatItem extends Omit<ConditionalFormat, "conditions"> {
    details: any;
    conditionValue: any;
    recipientList?: ConditionalFormatEmailRecipientDTO[];
}

export interface ConditionalFieldItem extends Omit<ConditionalFieldDTO, "displayKey"> {
    name: string;
}

export type EditEvent = {
    type: string;
    condition: ConditionalFormatItem;
}