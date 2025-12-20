import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class ApprovalGroupListService {
    constructor(private angularDataService: AngularDataService) {};

    getListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {            
                alignment: 'center',
                dataField: 'approvalGroup',
                caption: lang.APPROVAL_GROUP
            },
            {            
                alignment: 'center',
                dataField: 'groupName',
                caption: lang.DESCRIPTION
            },
            {            
                alignment: 'center',
                dataField: 'forceLoginidUse',
                caption: lang.FORCE_LOGIN_ID_FOR_APPROVAL_GROUP,
                dataType: 'boolean',
                width: 260,
                calculateCellValue: function (data) {
                    let cellvalue = (data.forceLoginidUse == 'T' || data.forceLoginidUse == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'sendReminderEmail',
                caption: lang.SEND_REMINDER_TO_LAST_ACTION,
                width: 278,
                calculateCellValue: function (data) {
                    let cellvalue = (data.sendReminderEmail == 'T' || data.sendReminderEmail == true)? true: false;
                    return cellvalue;
                }
            },
            {            
                alignment: 'center',
                dataField: 'businessUnit',
                cellTemplate: 'downloadModuleTypeSettingsTemplate',
                caption: lang.BUSINESS_UNIT
            }
        ]
        return columns;
    }
}