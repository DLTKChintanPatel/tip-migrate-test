// LINT_TAG C2C7D68C4D2BFD927C4B738B2F9ECD6746DA8F455AEB4F9B56E245307DC5DE6A
'use strict';
import { Injectable } from "@angular/core";
import {map} from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { RiSetup } from "src/sm_client/app/common/dataservice/domain/riSetup.model";
import { RITransactSplitRequestDTO } from "src/sm_client/app/common/dataservice/dto/rITransactSplitRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { UpperLowerPartRevRequestDTO } from "src/sm_client/app/common/dataservice/dto/upperLowerPartRevRequestDTO.model";
import { TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { UserSettingsRequestDTO } from "src/sm_client/app/common/dataservice/dto/userSettingsRequestDTO.model";
import { TcCreateRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcCreateRequestDTO.model";

@Injectable()
export  class TraceableResultService {
    constructor ( public angularDataService: AngularDataService) {}

    splitRiTransact(params: RITransactSplitRequestDTO) {
        return this.angularDataService.splitRiTransact(params).pipe(map(response => response.body));
    }

    getSnPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getSnPwAdmin(params).pipe(map(response => response.body));
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));
    }

    getConfigurationPartRev(params: UpperLowerPartRevRequestDTO) {
        return this.angularDataService.getConfigurationPartRev(params).pipe(map(response => response.body));
    }

    getUserPref(params: UserSettingsRequestDTO) {
        return this.angularDataService.getUserPref(params).pipe(map(response => response.body));
    }

    createTc(params: TcCreateRequestDTO) {
        return this.angularDataService.createTc(params).pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>, flag: boolean, riSetup: RiSetup) {
        let columns: TipGridColumn[] = [ 
            {
                "alignment":          'center',
                "dataField":          'configCreated',
                "caption":            lang['CONFIGURATION_CREATED'],
                "dataType":           'boolean',
                "allowEditing":       false,
                "calculateCellValue": ( data ) => {
                    let cellvalue = ( data.configCreated == 'T' || data.configCreated == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":    'center',
                "dataField":    'beginningSn',
                "allowEditing": false,
                "caption":      lang['SERIAL_NUMBER']
            },
            {
                "name":         'qtySn',
                "alignment":    'center',
                "dataField":    'qtySn',
                "allowEditing": false,
                "caption":      lang['QUANTITY']
            }, {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": flag,
                "caption":      lang['LOT_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": flag,
                "caption":      lang['DATE_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": flag,
                "caption":      lang['HEAT_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": flag,
                "caption":      lang['TRACE_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'shelfLifeExpire',
                "allowEditing": flag,
                "caption":      lang['SHELF_LIFE_EXPIRATION'],
                "dataType":     'date'
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturer',
                "allowEditing": false,
                "caption":      lang['MANUFACTURER']
            },
            {
                "alignment":    'center',
                "dataField":    'manufacturerDesc',
                "allowEditing": false,
                "caption":      lang['MANUFACTURER_DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataField":    'systemLot',
                "allowEditing": false,
                "caption":      lang['SYSTEM_LOT']
            },
            {
                "alignment":    'center',
                "dataField":    'action',
                "allowEditing": false,
                "caption":      lang['DISPOSITION_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierSn',
                "allowEditing": false,
                "caption":      lang['SUPPLIER_SERIAL_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'ncnumber',
                "allowEditing": false,
                "caption":      lang['NC_NUMBER'],
                "cellTemplate": "navigateToLinkedDocTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'ncStatus',
                "allowEditing": false,
                "caption":      lang['STATUS']
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrderNumber',
                "allowEditing": false,
                "caption":      lang['HOST_ORDER_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'whoResp',
                "allowEditing": false,
                "caption":      lang['REVISED_BY']
            },
            {
                "alignment":    'center',
                "dataField":    'dateTransact',
                "dataType":     'datetime',
                "allowEditing": false,
                "caption":      lang['DATE_TRANSACTED']
            },
            {
                "alignment":    'center',
                "dataField":    'storedUid',
                "allowEditing": false,
                "caption":      lang['STORED_UID']
            },
            {
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "allowEditing": false,
                "caption":      lang['CONCATENATED_UID']
            },
            {
                "alignment":    'center',
                "dataField":    'uidConfirmed',
                "allowEditing": false,
                "caption":      lang['UID_CONFIRMED']
            },
            {
                "alignment":    "center",
                "dataField":    "inventoryItemNumber",
                "allowEditing": false,
                "caption":      lang['INVENTORY_ITEM_NUMBER']
            },
            {
                "alignment":    "center",
                "dataField":    "custom1",
                "allowEditing": !(riSetup.custom1Lock === null || riSetup.custom1Lock === 'T'),
                "caption":      riSetup.custom1Label || lang['CUSTOM1_LABEL']
            },
            {
                "alignment":    "center",
                "dataField":    "custom2",
                "allowEditing": !(riSetup.custom2Lock === null || riSetup.custom2Lock === 'T'),
                "caption":      riSetup.custom2Label || lang['CUSTOM2_LABEL']
            },
            {
                "alignment":    "center",
                "dataField":    "custom3",
                "allowEditing": !(riSetup.custom3Lock === null || riSetup.custom3Lock === 'T'),
                "caption":      riSetup.custom3Label || lang['CUSTOM3_LABEL']
            }
        ];
        return columns;
    }

    getFaiCompleteGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang['SERIAL_NUMBER']
            }, {
                "alignment": 'center',
                "dataField": 'qtySn',
                "caption":   lang['QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang['LOT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang['HEAT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang['DATE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang['TRACE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang['STORED_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang['CONCATENATED_UID']
            },
        ];
        return columns;
    }

    getTraceAssignedGridColumns(lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'qtySn',
                "caption":   lang['QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang['SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang['LOT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang['HEAT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang['DATE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang['TRACE_CODE']
            },
        ];
        return columns;
    }

    getBomPartRevListColumns ( lang: Map<string, string>) {
        let columns: TipGridColumn[] = [
            {
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang['PART_REVISION']
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang['WORK_ORDER']
            }
        ];
        return columns;
    }

    getTccTop (self): TipQaUiElement[] {
        let tccTopView: TipQaUiElement[] = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "operationCode",
                "ngClickEvent":     self.openOperationFind.bind(self)
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "workOrder",
                "ngClickEvent":     self.openTccWorkOrderFind,
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "partNumber",
                "ngClickEvent":     self.openTccPartFind
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle (self): TipQaUiElement[] {
        let tccMiddleView: TipQaUiElement[] = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom (self): TipQaUiElement[] {
        let tccBottomView: TipQaUiElement[] = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }
}

