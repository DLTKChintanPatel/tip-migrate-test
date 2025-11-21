import { Injectable } from "@angular/core";
import lodash from "lodash";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { SaveWorkOrderDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveWorkOrderDataRequestDTO.model";
import { SFEOperationNotesRequestDTO } from "src/sm_client/app/common/dataservice/dto/sFEOperationNotesRequestDTO.model";
import { WoOpStepRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/woOpStepRelRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
import { positiveIntegerValidation } from "src/sm_client/app/utils/numberUtils";



@Injectable({
    providedIn: 'root'
})
export class WOOpStepRelService {

    constructor(private angularDataService: AngularDataService) {};

    getOperationNotes(params: SFEOperationNotesRequestDTO) {
        return this.angularDataService.getOperationNotes(params).pipe(
            map(response => response.body)
        );
    }

    getWoOpStepRel(params: WoOpStepRelRequestDTO) {
        return this.angularDataService.getWoOpStepRel(params).pipe(
            map(response => response.body)
        )
    }

    getAllRoutingOpCodes(params: BaseRequestDTO) {
        return this.angularDataService.getAllRoutingOpCodes(params).pipe(
            map(response => response.body)
        )
    }

    saveOrUpdateWorkOrderData(params: SaveWorkOrderDataRequestDTO) {
        return this.angularDataService.saveOrUpdateWorkOrderData(params).pipe(
            map(response => response.body)
        )
    }

    getListGridColumns(lang: any, planNumber: number, isCurrentRouteRevision: boolean) {
        let columns: TipGridColumn[] = [
            {
                "alignment":     'center', //can edit
                "dataField":     'stepOrder',
                "dataType":      'number',
                "caption":       lang.STEP_ORDER,
                "allowEditing":  (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":      (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editorOptions": positiveIntegerValidation
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'stepOrderDesc',
                "caption":      lang.STEP_ORDER_DESCRIPTION,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null
            },
            {
                "alignment":     'center', //can edit
                "dataField":     'stepOrderSub',
                "dataType":      'number',
                "caption":       lang.SUB_STEP_ORDER,
                "allowEditing":  (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":      (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editorOptions": positiveIntegerValidation
            },
            {
                "alignment":     'center', //can edit
                "dataField":     'operationCode',
                "caption":       lang.OPERATION_CODE,
                //"cssClass":  'uppercase'
                "customizeText": (e) => e.value ? lodash.upperCase(e.value as string) : null, 
                "allowEditing":  false,
                "cssClass":      'readonly',
                "cellTemplate": 'findFormDataViewTemplate',
                
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center', //can edit
                "dataField": 'operationStatus',
                "caption":   lang.OPERATION_STATUS,
                "allowEditing": isCurrentRouteRevision,
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'launchExternalType',
                "caption":      lang.OPERATION_METHOD,
                "allowEditing": false,
                "cssClass":     'readonly',
                "lookup":    {
                    "dataSource": [
                        { "key": 'N', "value": 'N' },
                        { "key": 'I', "value": 'I' },
                        { "key": 'S', "value": 'S' },
                        { "key": 'P', "value": 'P' },
                    ],
                    "valueExpr":   "value",
                    "displayExpr": "key"
                },  
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "dataType":  'number',
                "allowEditing": isCurrentRouteRevision,
                "caption":   lang.ACCEPTED_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "dataType":  'number',
                "allowEditing": isCurrentRouteRevision,
                "caption":   lang.SCRAPPED_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "dataType":  'number',
                "allowEditing": isCurrentRouteRevision,
                "caption":   lang.NCR_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "dataType":  'number',
                "allowEditing": isCurrentRouteRevision,
                "caption":   lang.MFG_COMPLETION_QTY,
                // "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'opControlInspection',
                "caption":      lang.INSPECTION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'opControlManufacturing',
                "caption":      lang.MANUFACTURING,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'opControlOsp',
                "caption":      lang.OSP,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'deptCode',
                "caption":      lang.DEPARTMENT_CODE,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'workCenter',
                "caption":      lang.WORK_CENTER,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'reworkStep', //can edit
                "caption":      lang.REWORK_STEP,
                //dataType: 'boolean',
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'reworkType',
                "caption":      lang.REWORK_TYPE,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'operationHours',
                "caption":      lang.OPERATION_HOURS,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'altOperation',
                "caption":      lang.ALTERNATE_OPERATION,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "lookup":    {
                    "dataSource": [
                        { "key": 'Y', "value": 'Y' },
                        { "key": 'N', "value": 'N' },
                    ],
                    "valueExpr":   "key",
                    "displayExpr": "value"
                },  
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'priorityOverrideType',
                "caption":      lang.PRIORITY_OVERRIDE_TYPE,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'processCode',
                "caption":      lang.PROCESS_CODE,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'toolNum',
                "caption":      lang.TOOL_NUMBER,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment":    'center', //can edit
                "dataField":    'skillLevel',
                "caption":      lang.SKILL_LEVEL,
                "allowEditing": (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":     (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editCellTemplate": 'findFormDataEditTemplate',
                "cellTemplate": "findFormDataViewTemplate",
            },
            {
                "alignment":          'center',
                "dataField":          'preventIfPriorIncomplete',
                "caption":            lang.PREVENT_PROCESSING_IF_PRIOR_OPERATIONS_ARE_INCOMPLETE,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "width":              190,
                "calculateCellValue": function (data) {
                    let cellvalue = (data != null && data != undefined && (data.preventIfPriorIncomplete == 'T' || data.preventIfPriorIncomplete == true)) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang.OPERATION_CODE_REVISION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'fromHost',
                "caption":      lang.FROM_HOST,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang.HOST_MRP_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang.HOST_ORG,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "dataType":     'date',
                "caption":      lang.HOST_IMPORT_DATE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            // {
            //     alignment: 'center',
            //     dataField: 'routeNumber',
            //     caption: lang.ROUTING_NUMBER,
            //     allowEditing: false,
            //     cssClass:     'readonly'
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'routingSequenceId',
            //     allowEditing: false,
            //     caption: lang.ROUTE_SEQ_ID,
            //     cssClass:     'readonly'
            // },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang.BUSINESS_UNIT,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModifiedStep',
                "allowEditing": false,
                "caption":      lang.REVISED_BY,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModifiedStep',
                "allowEditing": false,
                "dataType":     'datetime',
                "caption":      lang.DATE_REVISED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'alternateGrp',
                "caption":      lang.ALTERNATE_GROUP,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang.OPERATOR,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'goperationHistPk',
                "caption":      lang.PRIMARY_KEY_PK,
                "allowEditing": false,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'totalRunHours',
                "caption":      lang.TOTAL_RUN_HOURS,
                "cssClass":     'readonly',
                "allowEditing": false
            },
            {
                "alignment":     'center',
                "dataField":     'mfgPercentageCmplt',
                "caption":       lang.MFG_PERCENTAGE_COMPLETE,
                "allowEditing":  (planNumber == 0 && isCurrentRouteRevision),
                "cssClass":      (planNumber != 0 || !isCurrentRouteRevision) ? 'readonly' : null,
                "editorOptions": {
                    "max": 100,
                    "min": 0
                },
                "dataType": 'number'
            },
            {
                "alignment":    'center',
                "dataField":    'stepQty',
                "caption":      lang.STEP_QUANTITY,
                "allowEditing": false,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'auditTrailRevision',  // TFS-2506375: Renamed from routeRev
                "caption":      lang.AUDIT_TRAIL_REVISION,  // TFS-2506375: Re-labeled from "Route Revision" to "Audit Trail Revision"
                "allowEditing": false,
                "dataType":     'number',
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }
}