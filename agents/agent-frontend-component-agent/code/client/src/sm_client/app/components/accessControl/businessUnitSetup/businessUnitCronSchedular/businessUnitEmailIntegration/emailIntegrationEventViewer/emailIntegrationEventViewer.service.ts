import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AgentsInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/agentsInfoRequestDTO.model";
import { EmailMsgRequestDTO } from "src/sm_client/app/common/dataservice/dto/emailMsgRequestDTO.model";
import { ResendErroredEmailRequest } from "src/sm_client/app/common/dataservice/dto/resendErroredEmailRequest.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";



@Injectable({
    providedIn: 'root'
})
export class EmailIntegrationEventViewerService {

    constructor(private angularDataService: AngularDataService) {};

    resendErroredEmail(params: ResendErroredEmailRequest) {
        return this.angularDataService.resendErroredEmail(params).pipe(
            map(response => response.body)
        )
    }

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

    getAgentServers(){
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        )
    }

    getEmailMsg(params: EmailMsgRequestDTO) {
        return this.angularDataService.getEmailMsg(params).pipe(
            map(response => response.body)
        )
    }

    getAgentDetail(params: AgentsInfoRequestDTO) {
        return this.angularDataService.getAgentDetail(params).pipe(
            map(response => response.body)
        )
    }

    getEventViewerEmailRecordColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'msgId',
                "caption":      lang.MSG_ID,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'messageType',
                "caption":      lang.MESSAGE_TYPE,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "dataField":          'content',
                "caption":            lang.MESSAGE_TEXT,
                "calculateCellValue": (rowData) => {
                    if (rowData && (rowData.content != null && rowData.content != undefined && rowData.content != "")) {
                        return $('<i>').html(rowData.content ? rowData.content : '').text();
                    }
                    return "";
                },
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'recipntEmailAddr',
                "caption":      lang.EMAIL_RECEIPIENT,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
               //"dataField":    'ccEmailAddr',
               "calculateCellValue": (rowData) => {
                let ccText = "";
                if (rowData) {
                    ccText = rowData.ccEmailAddr ? rowData.ccEmailAddr : ""+ rowData.ccEmailAddr2 ? rowData.ccEmailAddr2 : "";
                }
                return ccText;
                },   
                "caption":      lang.CC_EMAIL_ADDR,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'enteredDate',
                "dataType":     'datetime',
                "caption":      lang.CREATED_DATE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'sentDate',
                "dataType":     'datetime',
                "caption":      lang.SENT_DATE,
                "allowEditing": false,
            },
            {
                "alignment":    'center',
                "dataField":    'rStatus',
                "caption":      lang.RECORD_STATUS,
                "allowEditing": false,
            },
            {
                "alignment":          'center',
                "calculateCellValue": (rowData) => {
                    if (rowData) {
                        return $('<i>').html(rowData.messageText ? rowData.messageText : '').text() + $('<i>').html(rowData.messageText2 ? rowData.messageText2 : '').text();
                    }
                    return "";
                },
                "caption":      lang.ERROR_MESSAGE,
                "allowEditing": false,
            }
        ];
        return columns;
    }
}