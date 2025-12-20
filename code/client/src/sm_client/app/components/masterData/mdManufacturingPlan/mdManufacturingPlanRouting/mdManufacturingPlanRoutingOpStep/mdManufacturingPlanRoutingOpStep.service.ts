// // LINT_TAG B9F9B4F94115495FF5E1ABB5C5782AFFB0A7687B5343D8DD4202B1853A44BC95
// 'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { MfgPlanApplyRoutingStepsRequestDTO } from "src/sm_client/app/common/dataservice/dto/mfgPlanApplyRoutingStepsRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { positiveIntegerValidation } from "src/sm_client/app/utils/numberUtils";

@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanRoutingOpStepService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
            "alignment":     'center',
            "dataField":     'stepOrder',
            "caption":       lang["STEP_ORDER"],
            "dataType":      'number',
            "editorOptions": positiveIntegerValidation,
        },
        {
				"id":	'mdManufacturingPlanRoutingOpStepGrid1',
            "alignment": 'center',
            "dataField": 'stepOrderDesc',
            "caption":   lang["STEP_ORDER_DESCRIPTION"]
        },
        {
				"id":	'mdManufacturingPlanRoutingOpStepGrid2',
            "alignment":     'center',
            "dataField":     'stepOrderSub',
            "caption":       lang["SUB_STEP_ORDER"],
            "dataType":      'number',
            "editorOptions": positiveIntegerValidation
        },
        {
				"id":	'mdManufacturingPlanRoutingOpStepGrid3',
            "alignment":    'center',
            "dataField":    'operationCode',
            "caption":      lang["OPERATION_CODE"],
            "allowEditing": false,
            "cellTemplate": "viewOperationCode",
            "editCellTemplate":"editOperationCode",
        },
        {
				"id":	'mdManufacturingPlanRoutingOpStepGrid4',
            "alignment":    'center',
            "dataField":    'operationDesc',
            "allowEditing": false,
            "caption":      lang["OPERATION_CODE_DESCRIPTION"]
        },
        {
				"id":	'mdManufacturingPlanRoutingOpStepGrid5',
            "alignment":          'center',
            "dataField":          'commonOperation',
            "caption":            lang["COMMON_OPERATION"],
            "allowEditing":       false,
            "dataType":           'boolean',
            "cssClass":           'readonly',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.commonOperation == 'T' || data.commonOperation == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'launchExternalType',
            "caption":   lang["OPERATION_METHOD"]
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            lang["INSPECTION"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                return cellvalue;
            },
            // "cssClass": function (data) {
            //     if (!data) return ('' as string);
            //     if (data.launchExternalType == 'P') {
            //         return ('readonly' as string);
            //     } else {
            //         return ('' as string);
            //     }
            // }
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            lang["MANUFACTURING"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                return cellvalue;
            },
            // "cssClass": function (data) {
            //     if (!data) return '';
            //     if (data.launchExternalType == 'P') {
            //         return 'readonly';
            //     } else {
            //         return '';
            //     }
            // },
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            lang["OSP"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                return cellvalue;
            },
            // "cssClass": function (data) {
            //     if (data && data.launchExternalType == 'P') {
            //         return 'readOnly';
            //     } else {
            //         return '';
            //     }
            // },
        },
        {
            "alignment": 'center',
            "dataField": 'deptCode',
            "caption":   lang["DEPARTMENT_CODE"],
            "cellTemplate": "viewDeptCode",
            "editCellTemplate":"editDeptCode",
        },
        {
            "alignment": 'center',
            "dataField": 'workCenter',
            "caption":   lang["WORK_CENTER"],
            "cellTemplate": "viewWorkCenter",
            "editCellTemplate":"editWorkCenter",
        },
        {
            "alignment":          'center',
            "dataField":          'reworkStep',
            "caption":            lang["REWORK_STEP"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                return cellvalue;
            },
        },
        {
            "alignment": 'center',
            "dataField": 'reworkType',
            "caption":   lang["REWORK_TYPE"]
        },
        {
            "alignment": 'center',
            "dataField": 'operationHours',
            "caption":   lang["OPERATION_HOURS"]
        },
        {
            "alignment": 'center',
            "dataField": 'altOperation',
            "caption":   lang["ALTERNATE_OPERATION"],
        },
        {
            "alignment": 'center',
            "dataField": 'priorityOverrideType',
            "caption":   lang["PRIORITY_OVERRIDE_TYPE"]
        },
        {
            "alignment":    'center',
            "dataField":    'opcodeRevision',
            "caption":      lang["OPERATION_CODE_REVISION"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":          'center',
            "dataField":          'fromHost',
            "caption":            lang["FROM_HOST"],
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                if (!data) return false;
                let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostMrpType',
            "caption":      lang["HOST_MRP_TYPE"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostOrganization',
            "caption":      lang["HOST_ORG"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'hostLastImportDate',
            "caption":      lang["HOST_IMPORT_DATE"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment":    'center',
            "dataField":    'routeNumber',
            "caption":      lang["ROUTING_NUMBER"],
            "allowEditing": false,
            "cssClass":     'readonly'
        },
        {
            "alignment": 'center',
            "dataField": 'routingSequenceId',
            "caption":   lang["ROUTE_SEQ_ID"]
        },
        {
            "alignment": 'center',
            "dataField": 'alternateGrp',
            "caption":   lang["ALTERNATE_GROUP"],
            "dataType":  'number'
        },
        {
            "alignment":    'center',
            "dataField":    'goperationHistPk',
            "caption":      lang["PRIMARY_KEY_PK"],
            "allowEditing": false,
            "dataType":     'number'
        },
        // TFS-2093935-JMW-0014.01, 0014.03: Start Date column with red asterisk
        {
            "alignment":    'center',
            "dataField":    'startDate',
            "dataType":     'date',
            "caption":      lang["START_DATE"],
            "format":       'MM/dd/yyyy',
            "editorOptions": {
                "type": 'date',
                "displayFormat": 'MM/dd/yyyy'
            },
            "headerCellTemplate": (columnHeader, headerInfo) => {
                columnHeader.append(`${lang["START_DATE"]} *`);
                $(columnHeader).addClass("red-color");
            }
        },
        // TFS-2093935-JMW-0014.02, 0014.09: End Date column
        {
            "alignment":    'center',
            "dataField":    'endDate',
            "dataType":     'date',
            "caption":      lang["END_DATE"],
            "format":       'MM/dd/yyyy',
            "editorOptions": {
                "type": 'date',
                "displayFormat": 'MM/dd/yyyy'
            }
        },
        {
            "alignment":    'center',
            "dataField":    'auditTrailRevision',
            "caption":      lang["AUDIT_TRAIL_REVISION"],
            "allowEditing": false,
            "cssClass":     'readonly',
            "dataType":     'number'
        },
        ];
        return columns;
    }

    applyRoutingOperationStepsForMfg(params: MfgPlanApplyRoutingStepsRequestDTO){
        return this.angularDataService.applyRoutingOperationStepsForMfg(params).pipe(map(response => response.body));
    }

}
