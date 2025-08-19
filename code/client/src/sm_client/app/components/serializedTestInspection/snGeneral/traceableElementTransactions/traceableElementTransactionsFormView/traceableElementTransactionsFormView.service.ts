// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed, using Angular Router
// import { $injector } from '@uirouter/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CustomElementGetSaveDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetSaveDataRequestDTO.model';
import { GetGUiAssetSpecDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getGUiAssetSpecDataRequestDTO.model';
import { GetTraceStatusInternCustSnRelHistRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTraceStatusInternCustSnRelHistRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { MinStepSnRequestDTO } from 'src/sm_client/app/common/dataservice/dto/minStepSnRequestDTO.model';
import { SFEToolUsageDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageDTO.model';
import { SFEToolUsageRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sFEToolUsageRequestDTO.model';
import { SnSpecInstructionsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snSpecInstructionsRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { TimeLapseOperationDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/timeLapseOperationDataRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class TraceableElementTransactionsFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getMemoText(params: MemoRequestDTO) {
        return  this.angularDataService.getMemoText(params).pipe(
            map(response => response.body)
        )
    }

    getSnSpecInstructionsForSnTransHist(params: SnSpecInstructionsRequestDTO) {
        return  this.angularDataService.getSnSpecInstructionsForSnTransHist(params).pipe(
            map(response => response.body)
        )
    }

    getTraceElementTransactionsAuditTrail(params: GetTraceStatusInternCustSnRelHistRequestDTO) {
        return  this.angularDataService.getTraceElementTransactionsAuditTrail(params).pipe(
            map(response => response.body)
        )
    }

    getSupplierName(params: SupplierNameRequestDTO) {
        return  this.angularDataService.getSupplierName(params).pipe(
            map(response => response.body)
        )
    }

    sfeDeleteTool(params: SFEToolUsageDTO) {
        return  this.angularDataService.sfeDeleteTool(params).pipe(
            map(response => response.body)
        )
    }

    sfeSaveTool(params: SFEToolUsageDTO) {
        return  this.angularDataService.sfeSaveTool(params).pipe(
            map(response => response.body)
        )
    }

    validateToolNumber(toolNum: string, gageValidate: string) {
        return  this.angularDataService.validateToolNumber(toolNum, gageValidate).pipe(
            map(response => response.body)
        )
    }

    getShopRecordToolsData(params: SFEToolUsageRequestDTO) {
        return  this.angularDataService.getShopRecordToolsData(params).pipe(
            map(response => response.body)
        )
    }

    getTimeLapseInfoGridData(params: TimeLapseOperationDataRequestDTO) {
        return  this.angularDataService.getTimeLapseOperationData(params).pipe(
            map(response => response.body)
        )
    }

    getMinStepSn(params: MinStepSnRequestDTO) {
        return  this.angularDataService.getMinStepSn(params).pipe(
            map(response => response.body)
        )
    }

    getSavedCustomElementDataForSn(params: CustomElementGetSaveDataRequestDTO) {
        return  this.angularDataService.getSavedCustomElementDataForSn(params).pipe(
            map(response => response.body)
        )
    }

    getItemMaster(params: ItemMasterRequestDTO, hideLoadPanel?: boolean){
        return  this.angularDataService.getItemMaster(params, hideLoadPanel).pipe(
            map(response => response.body)
        )
    }

    getGUiAssetSpecData(params: GetGUiAssetSpecDataRequestDTO) {
        return  this.angularDataService.getGUiAssetSpecData(params).pipe(
            map(response => response.body)
        )
    }

    getListGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'traceableElementTransactionsFormViewGrid1',
                "alignment": 'center',
                "dataField": 'snsn',
                "caption":   lang.SEQUENCE_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid2',
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid3',
                "alignment": 'center',
                "dataField": 'defectQty',
                "caption":   lang.DEFECT_QUANTITY
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid4',
                "alignment": 'center',
                "dataField": 'defectnum',
                "caption":   lang.DEFECT_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid5',
                "alignment": 'center',
                "dataField": 'retestInsp',
                "caption":   lang.RETEST_INSPECTION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid6',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid7',
                "alignment": 'center',
                "dataField": 'partRev',
                "caption":   lang.PART_REVISION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid8',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid9',
                "alignment": 'center',
                "dataField": 'operator',
                "caption":   lang.OPERATOR,
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid10',
                "alignment": 'center',
                "dataField": 'opdatetime',
                "caption":   lang.DATE_OF_OPERATION,
                "dataType":  'date'
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid11',
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang.NC_SEQUENCE_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid12',
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang.NC_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid13',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY,
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid14',
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'

            },
            {
				"id":	'traceableElementTransactionsFormViewGrid15',
                "alignment": 'center',
                "dataField": 'operation',
                "caption":   lang.OPERATION_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid16',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid17',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid18',
                "alignment": 'center',
                "dataField": 'queTimeHrs',
                "caption":   lang.ELAPSED_TIME
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid19',
                "alignment": 'center',
                "dataField": 'operresp',
                "caption":   lang.OPERATOR_RESPONSIBLE,
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid20',
                "alignment": 'center',
                "dataField": 'nextOperation',
                "caption":   lang.NEXT_OPERATION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid21',
                "alignment": 'center',
                "dataField": 'nextOperationStepOrder',
                "caption":   lang.NEXT_OPERATION_STEP_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid22',
                "alignment": 'center',
                "dataField": 'nextOperationStepOrderSub',
                "caption":   lang.NEXT_OPERATION_SUB_STEP_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid23',
                "alignment": 'center',
                "dataField": 'prevWorkOrder',
                "caption":   lang.PREVIOUS_WORK_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid24',
                "alignment": 'center',
                "dataField": 'designate',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid25',
                "alignment": 'center',
                "dataField": 'component',
                "caption":   lang.COMPONENT_PART_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid26',
                "alignment": 'center',
                "dataField": 'compvend',
                "caption":   lang.COMPONENT_SUPPLIER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid27',
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid28',
                "alignment": 'center',
                "dataField": 'inspectPartRevision',
                "caption":   lang.INSPECTION_PART_REVISION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid29',
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid30',
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid31',
                "alignment": 'center',
                "dataField": 'locateCode',
                "caption":   lang.LOCATION_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid32',
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang.REVISION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid33',
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid34',
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang.CONCATENATED_UID
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid35',
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid36',
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid37',
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid38',
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang.TRACE_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid39',
                "alignment": 'center',
                "dataField": 'dateCodeQuantity',
                "caption":   lang.QUANTITY
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid40',
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang.ITEM_TYPE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid41',
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.WORK_ORDER_PROJECTS
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid42',
                "alignment": 'center',
                "dataField": 'templateRouteCodeUsed',
                "caption":   lang.WORK_ORDER_ROUTING_TEMPLATE_USED
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid43',
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang.WORK_ORDER_ROUTING_TEMPLATE_REVISION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid44',
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.WORK_ORDER_PLANNER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid45',
                "alignment": 'center',
                "dataField": 'jobDate',
                "dataType":  'date',
                "caption":   lang.WORK_ORDER_DATE_RELEASED
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid46',
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "dataType":  'date',
                "caption":   lang.WORK_ORDER_DATE_COMPLETION_SCHEDULED
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid47',
                "alignment":          'center',
                "dataField":          'workOrderStatus',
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
                "dataField": 'priority',
                "caption":   lang.WORK_ORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'opcodeRevision',
                "caption":   lang.OPERATION_CODE_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'opControlInspection',
                "caption":   lang.INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'opControlManufacturing',
                "caption":   lang.MANUFACTURING
            },
            {
                "alignment": 'center',
                "dataField": 'opControlOsp',
                "caption":   lang.OSP
            },
            // need more info
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.BUYOFF_NC_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.BUYOFF_NC_LINE
            // },
            // {
            //     alignment: 'center',
            //     dataField: '',
            //     caption: lang.BUYOFF_NC_QTY
            // },
            {
                "alignment": 'center',
                "dataField": 'workShift',
                "caption":   lang.WORK_SHIFT
            },
        ];

        return columns;
    }

    getTimeLapseInfoGridColumns(lang) {
        var columns: Array<TipGridColumn> = [
            {
				"id":	'traceableElementTransactionsFormViewGrid48',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid49',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "dataType":  'number',
                "caption":   lang.STEP_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid50',
                "alignment": 'center',
                "dataField": 'subStepOrder',
                "dataType":  'number',
                "caption":   lang.SUB_DASH_STEP_ORDER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid51',
                "alignment": 'center',
                "dataField": 'segmentName',
                "caption":   lang.SEGMENT_NAME
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid52',
                "alignment":    'center',
                "dataField":    'duration',
                "dataType":     'number',
                "caption":      lang.DURATION_IN_MINUTES,
                "cellTemplate": (container, options) => {
                    let cellElement = $(container);
                    cellElement.addClass(this.getTimeLapseCellBackgroundColor(options.data.duration,
                        options.data.minDuration, options.data.maxDuration, options.data.warnMinutes));
                    cellElement[0].innerText = options.data.duration || "";
                }
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid53',
                "alignment": 'center',
                "dataField": 'warnMinutes',
                "dataType":  'number',
                "caption":   lang.WARN_MINUTES
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid54',
                "alignment": 'center',
                "dataField": 'minDuration',
                "dataType":  'number',
                "caption":   lang.MIN_DURATION
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid55',
                "alignment": 'center',
                "dataField": 'maxDuration',
                "dataType":  'number',
                "caption":   lang.MAX_DURATION
            }
        ];

        return columns;
    }

    getTimeLapseCellBackgroundColor(value, minValue, maxValue, warnValue) {
        if (value) {
            if (!minValue) {
                if (!maxValue) {
                    return 'tip-green-background';
                } else if (value > warnValue && value < maxValue) {
                    return 'tip-yellow-background';
                } else if (value < maxValue) {
                    return 'tip-green-background';
                } else if (value > maxValue) {
                    return 'tip-red-background';
                }
            } else if (value < minValue) {
                return 'tip-red-background';
            } else if (value > warnValue && value < maxValue) {
                return 'tip-yellow-background';
            } else if (value < maxValue) {
                return 'tip-green-background';
            } else if (value > maxValue) {
                return 'tip-red-background';
            }
        }

        return "";
    }

    getShopDataCollectionGridColumns(lang) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'traceableElementTransactionsFormViewGrid56',
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
				"id":	'traceableElementTransactionsFormViewGrid57',
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
        ];
        return columns;
    }
}

