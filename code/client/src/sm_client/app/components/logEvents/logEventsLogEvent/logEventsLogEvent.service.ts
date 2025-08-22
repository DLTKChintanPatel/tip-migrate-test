// LINT_TAG 1473617621AB3E614BF3F82CACF0D8C0B0B863944695C914F3BFF08291293A0A
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {map} from "rxjs/operators";
import {LogEventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/logEventListRequestDTO.model";
import {MemoRequestDTO} from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class LogEventsLogEventService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getLogEventList(params: LogEventListRequestDTO) {
        return this.angularDataService.getLogEventList(params)
            .pipe(map(response => response.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemo(params)
            .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'logEventsLogEventGrid1',
                "alignment":    'center',
                "dataField":    'unused',
                "dataType":     'string',
                "caption":      lang["VIEW_EVENT"],
                "cellTemplate": 'logEventsViewTemplate'
            },
            {
				"id":	'logEventsLogEventGrid2',
                "alignment": 'center',
                "dataField": 'eventDate',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["EVENT_DATE"]
            },
            {
				"id":	'logEventsLogEventGrid3',
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang["EVENT_TYPE"]
            },
            {
				"id":	'logEventsLogEventGrid4',
                "alignment": 'center',
                "dataField": 'eventDescription',
                "dataType":  'string',
                "caption":   lang["EVENT_TYPE_DESCRIPTION"]
            },
            {
				"id":	'logEventsLogEventGrid5',
                "alignment":          'center',
                "dataField":          'cascadeEvent',
                "dataType":           'boolean',
                "caption":            lang["CASCADE_EVENT"],
                "calculateCellValue": (data) => {
                    return (data.cascadeEvent == 'T' || data.cascadeEvent == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntervalItems',
                "dataType":           'boolean',
                "caption":            lang["INCREMENT_INTERVAL_ITEMS"],
                "calculateCellValue": (data) => {
                    return (data.incrIntervalItems == 'T' || data.incrIntervalItems == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemHours',
                "dataType":           'boolean',
                "caption":            lang["INCREMENT_INTERVAL_ITEMS_HOURS"],
                "calculateCellValue": (data) => {
                    return (data.incrIntItemHours == 'T' || data.incrIntItemHours == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemUse',
                "dataType":           'boolean',
                "caption":            lang["INCREMENT_INTERVAL_ITEMS_USE"],
                "calculateCellValue": (data) => {
                    return (data.incrIntItemUse == 'T' || data.incrIntItemUse == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemHours',
                "dataType":           'boolean',
                "caption":            lang["RESET_INTERVAL_ITEM_HOURS"],
                "calculateCellValue": (data) => {
                    return (data.resetIntItemHours == 'T' || data.resetIntItemHours == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemUse',
                "dataType":           'boolean',
                "caption":            lang["RESET_INTERVAL_ITEM_USE"],
                "calculateCellValue": (data) => {
                    return (data.resetIntItemUse == 'T' || data.resetIntItemUse == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegAdvInterval',
                "dataType":           'boolean',
                "caption":            lang["ADVANCE_USE_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrUseSegAdvInterval == 'T' || data.incrUseSegAdvInterval == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegAdvInterval',
                "dataType":           'boolean',
                "caption":            lang["ADVANCE_HOURS_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegAdvInterval == 'T' || data.incrHoursSegAdvInterval == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegResetInterval',
                "dataType":           'boolean',
                "caption":            lang["RESET_USE_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrUseSegResetInterval == 'T' || data.incrUseSegResetInterval == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegResetInterval',
                "dataType":           'boolean',
                "caption":            lang["RESET_HOURS_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegResetInterval == 'T' || data.incrHoursSegResetInterval == true) ? true : false;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'intervalItemHours',
                "dataType":  'number',
                "caption":   lang["EVENT_INTERVAL_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'currentIntervalHours',
                "dataType":  'number',
                "caption":   lang["CURRENT_INTERVAL_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'totalIntervalHours',
                "dataType":  'number',
                "caption":   lang["TOTAL_INTERVAL_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'currentIntervalUse',
                "dataType":  'number',
                "caption":   lang["CURRENT_INTERVAL_USE"]
            },
            {
                "alignment": 'center',
                "dataField": 'totalIntervalUse',
                "dataType":  'number',
                "caption":   lang["TOTAL_INTERVAL_USE"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
        ];
        return columns;
    }
}
