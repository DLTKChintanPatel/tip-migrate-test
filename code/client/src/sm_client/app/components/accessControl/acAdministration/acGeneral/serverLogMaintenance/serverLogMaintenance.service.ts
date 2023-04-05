import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { ServerLogMaintenance } from './serverLogMaintenance.component';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { EmailWithAttachmentSendDTO } from 'src/sm_client/app/common/dataservice/dto/emailWithAttachmentSendDTO.model';
import { ServerLogRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serverLogRequestDTO.model';
import { BaseDTO } from 'src/sm_client/app/common/dataservice/dto/baseDTO.model';
import { AttachmentRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { LOGGING_LEVEL } from 'src/sm_client/app/components/common/enums-angular';


@Injectable({
    providedIn: 'root',
})

export class ServerLogMaintenanceService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    getLogGridColumns(lang: Map<string, string>,self): any {
            let columns : Array<TipGridColumn> = [
                {
                    "alignment":    'left',
                    "dataField":    'module',
                    "caption":      lang["MODULE"],
                    "allowEditing": false,
                },
                {
                    "alignment":      'left',
                    "dataField":      'logLevel',
                    "caption":        lang["LOGGING_LEVEL"],
                    "allowSorting":   false,
                    "allowFiltering": false,
                    //"allowSearching": false,
                    "allowEditing":   false,
                    "lookup" : {
                        "dataSource": [
                            { "key": LOGGING_LEVEL.DEBUG, "value": LOGGING_LEVEL.DEBUG },
                            { "key": LOGGING_LEVEL.INFO, "value": LOGGING_LEVEL.INFO },
                            { "key": LOGGING_LEVEL.ERROR, "value": LOGGING_LEVEL.ERROR },
                            { "key": LOGGING_LEVEL.TRACE, "value": LOGGING_LEVEL.TRACE },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    },
                    "cellTemplate": ( container, options ) => {
                        container = $(container);
                        container.append(options.data.logLevel);
                    }
                },
                {
                    "alignment":    'center',
                    "dataField":    'logButton',
                    "caption":      lang["LOGS"],
                    "cellTemplate": (cellElement, cellInfo) => {
                        cellElement = $(cellElement);
                        $('<a/>').addClass('dx-link')
                            .text(lang["VIEW_LOG"])
                            .on('dxclick', () => {
                                self.getServerLogs(cellInfo.data.moduleKey,
                                    cellInfo.data.logLevel);
                            })
                            .appendTo(cellElement);
                    },
                    "allowSorting":   false,
                    "allowFiltering": false,
                    //"allowSearching": false,
                    "allowEditing":   false,
                },
        ]
        return columns;
    }

    getGridDataSource(lang: Map<string, string>): any {
            let columns : {
                logLevel?: string;
                module?: string,
                moduleKey?: string,
                logButton?:string, 
    }[] = [
                {
                    "module":    lang["ACCESS_CONTROL"],
                    "moduleKey": lang["AC_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["ADV_PRODUCT_QUALITY"],
                    "moduleKey": lang["APQ_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["AUDIT_MANAGEMENT"],
                    "moduleKey": lang["AM_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["CORRECTIVE_ACTION"],
                    "moduleKey": lang["CA_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["CHANGE_MANAGEMENT"],
                    "moduleKey": lang["CM_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["COMPLAINT_HANDLING"],
                    "moduleKey": lang["CH_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["DOCUMENT_MANAGEMENT"],
                    "moduleKey": lang["DM_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["FAILURE_MODE_EFFECTS"],
                    "moduleKey": lang["FME_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["GAGE_AND_TOOL_MANAGEMENT"],
                    "moduleKey": lang["GT_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["IN_PROCESS_INSPECTION"],
                    "moduleKey": lang["IP_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["MASTER_DATA"],
                    "moduleKey": lang["MD_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["NONCONFORMANCE"],
                    "moduleKey": lang["NC_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["RECEIVING_INSPECTION"],
                    "moduleKey": lang["RI_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["RISK_MANAGEMENT"],
                    "moduleKey": lang["RSK_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["SERIALIZED_TEST_AND_INSPECTION"],
                    "moduleKey": lang["SN_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["STATISTICAL_PROCESS_CONTROL"],
                    "moduleKey": lang["SPC_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["SUPPLIER_MANAGEMENT"],
                    "moduleKey": lang["SM_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["TEMPERATURE_CONTROLLED_MATERIAL"],
                    "moduleKey": lang["TCM_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["TRAINING_MANAGEMENT"],
                    "moduleKey": lang["TM_MODULE"],
                    "logButton": ""
                },
                {
                    "module":    lang["INBOUND_INTERFACE_LOGS"],
                    "moduleKey": lang["INBOUND_AGENT_LOGS"],
                    "logButton": ""
                },
                {
                    "module":    lang["OUTBOUND_INTERFACE_LOGS"],
                    "moduleKey": lang["OUTBOUND_AGENT_LOGS"],
                    "logButton": ""
                },
                {
                    "module":    lang["COMMON_LOGS"],
                    "moduleKey": lang["COMMON_LOGS"],
                    "logButton": ""
                }
        ]
        return columns;
    }

    getServerLogs(params: ServerLogRequestDTO) {
        return this.angularDataService.getServerLogs(params).pipe(
            map(response => response.body)
        );
    }

    getServerLogsForEmail(params: ServerLogRequestDTO) {
        return this.angularDataService.getServerLogsForEmail(params).pipe(
            map(response => response.body)
        );
    }

    deleteServerLogEmailAttachments(params: AttachmentRequestDTO, hideLoadPanel: boolean) {
        return this.angularDataService.deleteServerLogEmailAttachments(params,hideLoadPanel).pipe(
            map(response => response.body));
    }

    sendServerLogEmail(params: EmailWithAttachmentSendDTO) {
        return this.angularDataService.sendServerLogEmail(params).pipe(
            map(response => response.body));
    }
}