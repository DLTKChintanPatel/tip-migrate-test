import { BaseRequestDTO } from './baseRequestDTO.model';


export interface ApprGroupsRequestDTO extends BaseRequestDTO {
    approvalGroup?: string;
    businessUnit?: string;
    groupName?: string;
    forceLoginidUse?: string;
    sendReminderEmail?: string;
    RStatus?: string;
    module?: string;
    approval?: boolean;
    beingUpdatedFromAgent?: boolean;
    isCreating?: boolean;
    isReactivating?: boolean;
    queryLbu?: boolean;
    supplierNumber?: string;
    siteCode?: string;
}