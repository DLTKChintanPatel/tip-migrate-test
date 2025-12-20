'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { TraceableIndenturedListsRequestDTO } from "src/sm_client/app/common/dataservice/dto/traceableIndenturedListsRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { Observable } from "rxjs";
import { TraceableIndenturedViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/traceableIndenturedViewRequestDTO.model";
import { TraceableIndenturedViewResponseDTO } from "src/sm_client/app/common/dataservice/dto/traceableIndenturedViewResponseDTO.model";
import { TipTreeListColumn } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";

@Injectable({
    providedIn: 'root',
})
export class TcManageIndentureService {
    constructor(public angularDataService: AngularDataService) {}

    getTraceableIndenturedLists(params: TraceableIndenturedListsRequestDTO) {
        return this.angularDataService.getTraceableIndenturedLists(params)
            .pipe(map(response => response.body));
    }

    getSnSetup() {
        return this.angularDataService.getSnSetup()
            .pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }

    getTcManageIndentureList(params: TraceableIndenturedViewRequestDTO): Observable<TraceableIndenturedViewResponseDTO> {
        return this.angularDataService.getTcManageIndentureList(params)
            .pipe(map(response => response.body));
    }

    getIndentureGridColumns(lang : Map<string, string>, showEventIntervalSegments: boolean, showNcDrawColumns: boolean = false): Array<TipTreeListColumn> {
        let firstColumns: Array<TipTreeListColumn> = [
            //When Adding to this list please also add columns to snParamsTraceableConfigReport.controller
            {
                "dataField":    "warningLimit",
                "caption":      "TC",
                "alignment":    "center",
                "cellTemplate": (container, options) => {
                    if (((options.data.hoursLifeLimited == 'T' || options.data.hoursLifeLimited == true) && options.data.hoursLifeLimitWarnAt && options.data.currentIntervalHours >= options.data.hoursLifeLimitWarnAt) ||
                        ((options.data.useLifeLimited == 'T' || options.data.useLifeLimited == true) && options.data.useLifeLimitWarnAt && options.data.currentIntervalUse >= options.data.useLifeLimitWarnAt)) {
                        $(container).css("background-color", "#FF7F00");
                        $(container).append('L');
                        options.data.warningLimit = 'L';
                    } else if (options.data.currentIntervalHours > options.data.hoursWarnAt || options.data.currentIntervalUse > options.data.useWarnAt) {
                        $(container).css("background-color", "#FFFF00");
                        $(container).append('W');
                        options.data.warningLimit = 'W';
                    }
                }
            },
            {
                "dataField": "partNumber",
                "caption":   lang['PART_NUMBER'],
                "alignment": "center",
            },
            {
                "dataField": "serialNumber",
                "caption":   lang['SERIAL_NUMBER'],
                "alignment": "center",
            },
            {
                "dataField": "partDesc",
                "caption":   lang['PART_DESCRIPTION'],
                "alignment": "center",
            },
            {
                "dataField":    "buildComment",
                "caption":      lang['BUILD_COMMENT'],
                "alignment":    "center",
            }];

        let lastColumns : Array<TipTreeListColumn>= [
            {
                "dataField": "ncnumber",
                "caption":   lang['NCNUMBER'],
                "alignment": "center",
            },
            {
                "dataField": "ncStatus",
                "caption":   lang['NC_STATUS'],
                "alignment": "center",
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCls',
                "dataType":  "date",
                "caption":   lang['DATE_NC_CLOSED'],
            },
            {
                "alignment":          'center',
                "dataField":          'externallyManaged',
                "caption":            lang['EXTERNALLY_MANAGED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.externallyManaged == 'T' || data.externallyManaged == true);
                },
                "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticality',
                "caption":   lang['PART_CRITICALITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'systemVersion',
                "caption":   lang['SYSTEM_VERSION']
            },
            {
                "alignment": 'center',
                "dataField": 'systemRevision',
                "caption":   lang['SYSTEM_REVISION']
            },
            {
                "alignment":          'center',
                "dataField":          'isConfigComplete',
                "caption":            lang['UPPER_LEVEL_CONFIGURATION_COMPLETE'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.isConfigComplete == 'T' || data.isConfigComplete == true);
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'deviceApproved',
                "caption":            lang['UPPER_LEVEL_DEVICE_APPROVED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.deviceApproved == 'T' || data.deviceApproved == true);
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'workOrder',
                "caption":            lang['UPPER_LEVEL_WORK_ORDER'],
                "calculateCellValue": (data) => {
                    return data.ulsn ? data.workOrder : '';
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ulReceiverNumber',
                "caption":   lang['UPPER_LEVEL_RECEIVER_NUMBER']
            },
            {
                "alignment":          'center',
                "dataField":          'lineReplaceableUnit',
                "caption":            lang['UPPER_LEVEL_LINE_REPLACEABLE_UNIT'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.lineReplaceableUnit == 'T' || data.lineReplaceableUnit == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'customerReportable',
                "caption":            lang['UPPER_LEVEL_CUSTOMER_REPORTABLE'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.customerReportable == 'T' || data.customerReportable == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'ulOperation',
                "caption":   lang['UPPER_LEVEL_OPERATION_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption":   lang['UPPER_LEVEL_PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartPlanner',
                "caption":   lang['PART_PLANNER']
            },
            {
                "alignment": 'center',
                "dataField": 'llDesignRevision',
                "caption":   lang['LOWER_LEVEL_DESIGN_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'llPartRevision',
                "caption":   lang['LOWER_LEVEL_BUILD_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang['LOWER_LEVEL_DISPLAY_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang['LOWER_LEVEL_REFERENCE_DESIGNATOR']
            },
            {
                "alignment": 'center',
                "dataField": 'receiverNumber',
                "caption":   lang['LOWER_LEVEL_RECEIVER_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang['LOWER_LEVEL_LOT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang['LOWER_LEVEL_DATE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang['LOWER_LEVEL_HEAT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'traceCode',
                "caption":   lang['LOWER_LEVEL_TRACE_CODE'],
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang['LOWER_LEVEL_STORED_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":   lang['LOWER_LEVEL_CONCATENATED_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'rawUid',
                "caption":   lang['LOWER_LEVEL_RAW_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'llCustCode',
                "caption":   lang['LOWER_LEVEL_CUSTOMER_CODE']
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "caption":            lang['TRACE_BY_SERIAL_NUMBER'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "dataType":           'boolean',
                "caption":            lang['TRACE_BY_LOT_CODE'],
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByLotCode == 'T' || data.traceByLotCode == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "caption":            lang['TRACE_BY_DATE_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByDateCode == 'T' || data.traceByDateCode == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "caption":            lang['TRACE_BY_RECEIVER_NUMBER'],
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByReceiverNumber == 'T' || data.traceByReceiverNumber == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "caption":            lang['TRACE_BY_HEAT_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByHeatCode == 'T' || data.traceByHeatCode == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "caption":            lang['TRACE_BY_TRACE_CODE'],
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByTraceCode == 'T' || data.traceByTraceCode == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "caption":            lang['TRACE_BY_WORK_ORDER'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByWorkOrder == 'T' || data.traceByWorkOrder == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "caption":            lang['TRACE_BY_UID'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByUid == 'T' || data.traceByUid == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "caption":            lang['TRACE_BY_SHELF_LIFE'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.traceByShelfLife == 'T' || data.traceByShelfLife == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'timeControlledItem',
                "caption":            lang['TIME_CONTROLLED_ITEM'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.timeControlledItem == 'T' || data.timeControlledItem == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeCycleDuration',
                "caption":   lang['LIFE_CYCLE_DURATION']
            },
            {
                "alignment":          'center',
                "dataField":          'uidConfirmed',
                "caption":            lang['UID_CONFIRMED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.uidConfirmed == 'T' || data.uidConfirmed == true);
                }
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateConfirmed',
                "caption":   lang['DATE_UID_CONFIRMED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoConfirmed',
                "caption":   lang['UID_CONFIRMED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang['QUANTITY_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang['COMPONENT_FIND_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang['COMPONENT_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang['MAKE_OR_BUY']
            },
            {
                "alignment":          'center',
                "dataField":          'llComponentRelease',
                "caption":            lang['COMPONENT_RELEASED'],
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    return (data.llComponentRelease == 'T' || data.llComponentRelease == true);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang['BOM_CONFIGURATION_ID']
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llEffectStartDate',
                "caption":   lang['COMPONENT_EFFECTIVE_START_DATE']
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llEffectEndDate',
                "caption":   lang['COMPONENT_EFFECTIVE_END_DATE']
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'llComponentReleaseDate',
                "caption":   lang['COMPONENT_RELEASE_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang['QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang['COMPONENT_LINE_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'softwareRequired',
                "caption":   lang['SOFTWARE_REQUIRED']
            },
            {
                "alignment": 'center',
                "dataField": 'softwareType',
                "caption":   lang['SOFTWARE_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'softwareCscName',
                "caption":   lang['SOFTWARE_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'softwareVersion',
                "caption":   lang['SOFTWARE_VERSION']
            },
            {
                "alignment": 'center',
                "dataField": 'itemType',
                "caption":   lang['ITEM_TYPE']
            },
            {
                "alignment":    'center',
                "dataField":    'drawingRev',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_DRAWING_REVISION']
            },
            {
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_DRAWING_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'qaConfirmed',
                "caption":   lang['CONFIRMED']
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateQaConfirmed',
                "caption":   lang['DATE_CONFIRMED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoQaConfirmed',
                "caption":   lang['CONFIRMED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'faiNumber',
                "caption":   lang['FAI_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'llPartPlanner',
                "caption":   lang['PART_PLANNER']
            },
            {
                "alignment": 'center',
                "dataField": 'phantomNextAssembly',
                "caption":   lang['PHANTOM_NEXT_ASSEMBLY']
            },
            {
                "alignment": 'center',
                "dataField": 'ecpNumber',
                "caption":   lang['ECP_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":   lang['UPPER_LEVEL_INVENTORY_ITEM_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'llInventoryItemNumber',
                "caption":   lang['LOWER_LEVEL_INVENTORY_ITEM_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'llWorkOrder',
                "caption":   lang['LOWER_LEVEL_WORK_ORDER']
            },
            {
                "alignment":          'center',
                "dataField":          'intervalControlledItem',
                "dataType":           'boolean',
                "caption":            lang['INTERVAL_CONTROLLED_ITEM'],
                "calculateCellValue": (data) => {
                    return (data.intervalControlledItem == 'T' || data.intervalControlledItem == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'hoursInterval',
                "dataType":  'number',
                "caption":   lang['HOURS_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'currentIntervalHours',
                "dataType":  'number',
                "caption":   lang['CURRENT_HOURS_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'hoursWarnAt',
                "dataType":  'number',
                "caption":   lang['HOURS_WARN_AT']
            },
            {
                "alignment":          'center',
                "dataField":          'hoursLifeLimited',
                "dataType":           'boolean',
                "caption":            lang['HOURS_LIFE_LIMITED'],
                "calculateCellValue": (data) => {
                    return (data.hoursLifeLimited == 'T' || data.hoursLifeLimited == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'hoursLifeLimit',
                "dataType":  'number',
                "caption":   lang['HOURS_LIFE_LIMIT']
            },
            {
                "alignment": 'center',
                "dataField": 'hoursLifeLimitWarnAt',
                "dataType":  'number',
                "caption":   lang['HOURS_LIFE_LIMIT_WARN_AT']
            },
            {
                "alignment": 'center',
                "dataField": 'useInterval',
                "dataType":  'number',
                "caption":   lang['USE_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'currentIntervalUse',
                "dataType":  'number',
                "caption":   lang['CURRENT_USE_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'useWarnAt',
                "dataType":  'number',
                "caption":   lang['USE_WARN_AT']
            },
            {
                "alignment":          'center',
                "dataField":          'useLifeLimited',
                "dataType":           'boolean',
                "caption":            lang['USE_LIFE_LIMITED'],
                "calculateCellValue": (data) => {
                    return (data.useLifeLimited == 'T' || data.useLifeLimited == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'useLifeLimit',
                "dataType":  'number',
                "caption":   lang['USE_LIFE_LIMIT']
            },
            {
                "alignment": 'center',
                "dataField": 'useLifeLimitWarnAt',
                "dataType":  'number',
                "caption":   lang['USE_LIFE_LIMIT_WARN_AT']
            },
            {
                "alignment": 'center',
                "dataField": 'totalIntervalHours',
                "dataType":  'number',
                "caption":   lang['TOTAL_HOURS_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'totalIntervalUse',
                "dataType":  'number',
                "caption":   lang['TOTAL_USE_INTERVAL']
            },
            //When Adding to this list please also add columns to snParamsTraceableConfigReport.controller
        ];

        // Conditionally add NC drawing columns if there are NC rows
        if (showNcDrawColumns) {
            let ncDrawColumns: Array<TipTreeListColumn> = [
                {
                    "alignment": 'center',
                    "dataField": 'ncDrawNum',
                    "caption":   lang['NC_DRAWING_NUMBER'],
                },
                {
                    "alignment": 'center',
                    "dataField": 'ncDrawRev',
                    "caption":   lang['NC_DRAWING_REVISION'],
                }
            ];
            // Insert NC drawing columns after ncDateCls (index 2 in lastColumns)
            lastColumns.splice(3, 0, ...ncDrawColumns);
        }

        if (showEventIntervalSegments) {
            let middleColumns: Array<TipTreeListColumn> = [
                {
                    "alignment": 'center',
                    "dataField": 'segmentName',
                    "dataType":  'string',
                    "caption":   lang['SEGMENT_NAME']
                }
            ];
            return firstColumns.concat(middleColumns, lastColumns);
        }  else {
            return firstColumns.concat(lastColumns);
        }
    }
}
