// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class TraceElementStatusFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getTraceElementStatusHistory(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return  this.angularDataService.getTraceElementStatusHistory(params).pipe(
            map(response => response.body)
        )
    }

    getHistoryListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'traceElementStatusFormViewGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
				"id":	'traceElementStatusFormViewGrid2',
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER
            },

            {
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR,
            },
            {
				"id":	'traceElementStatusFormViewGrid3',
                "alignment": 'center',
                "dataField": 'opdatetime',
                "caption":   lang.DATE_OF_OPERATION,
                "dataType":  'date'
            },
            {
				"id":	'traceElementStatusFormViewGrid4',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
				"id":	'traceElementStatusFormViewGrid5',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
				"id":	'traceElementStatusFormViewGrid6',
                "alignment": 'center',
                "dataField": 'lastOperation',
                "caption":   lang.LAST_OPERATION
            },
            {
				"id":	'traceElementStatusFormViewGrid7',
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang.OPERATION_CODE_REVISION
            },
            {
				"id":	'traceElementStatusFormViewGrid8',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
				"id":	'traceElementStatusFormViewGrid9',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
				"id":	'traceElementStatusFormViewGrid10',
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlInspection == 'T' || data.opControlInspection == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlManufacturing == 'T' || data.opControlManufacturing == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.opControlOsp == 'T' || data.opControlOsp == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang.PASS_OR_FAIL
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang.NEXT_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperationStepOrder',
                "caption":   lang.NEXT_OPERATION_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'nextOperationStepOrderSub',
                "caption":   lang.NEXT_OPERATION_SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NC_SEQUENCE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            },
            {
                "alignment":          'center',
                "dataField":          'itemType',
                "caption":            lang.ITEM_TYPE,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.itemType == 'E') ? lang.ENGINEERING : data.itemType == 'M' ? lang.MANUFACTURING : lang.PHANTOM;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'woProject',
                "caption":   lang.WORK_OREDER_PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTempUsed',
                "caption":   lang.WORK_ORDER_ROUTING_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTempRev',
                "caption":   lang.WORK_ORDER_ROUTING_TEMPLATE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'woPlanner',
                "caption":   lang.WORK_ORDER_PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'woDateReleased',
                "caption":   lang.WORK_ORDER_DATE_RELEASED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'woDateCompSched',
                "caption":   lang.WORK_ORDER_DATE_COMPLETION_SCHEDULED,
                "dataType":  'date'
            },
            {
                "alignment":          'center',
                "dataField":          'woStatus',
                "caption":            lang.WORK_ORDER_STATUS,
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang.RELEASED;
                        case "WIP":
                            return lang.STARTED;
                        case "CMP":
                            return lang.COMPLETE;
                        case "CLS":
                            return lang.CANCELLED;
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'woPriority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'nextWorkCenter',
                "caption":   lang.NEXT_WORK_CENTER
            }
        ];

        return columns;
    }
}

