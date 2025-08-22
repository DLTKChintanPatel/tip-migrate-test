// LINT_TAG 863D97F804B38F2E7E1F545A1EB211E7A5CF7E92967B7D4B567A158D4CDA4866
'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {LogEventSummaryListRequestDTO} from "src/sm_client/app/common/dataservice/dto/logEventSummaryListRequestDTO.model";
import {EventUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventUpdateRequestDTO.model";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GetIntervalControlRequestDTO} from "src/sm_client/app/common/dataservice/dto/getIntervalControlRequestDTO.model";
import {EventAuditAtRevisionRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventAuditAtRevisionRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class LogEventsService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    }

    getLogEventSummaryList(params: LogEventSummaryListRequestDTO) {
        return this.angularDataService.getLogEventSummaryList(params)
            .pipe(map(response => response.body));
    }
    saveUpdateEvent(params: EventUpdateRequestDTO) {
        return this.angularDataService.saveUpdateEvent(params)
            .pipe(map(response => response.body));
    }
    getEventList(params: EventListRequestDTO) {
        return this.angularDataService.getEventList(params)
            .pipe(map(response => response.body));
    }
    getIntervalControl(params: GetIntervalControlRequestDTO) {
        return this.angularDataService.getIntervalControl(params)
            .pipe(map(response => response.body));
    }
    getEventAuditAtRevision(params: EventAuditAtRevisionRequestDTO) {
        return this.angularDataService.getEventAuditAtRevision(params)
            .pipe(map(response => response.body));
    }

    getIntervalControlListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'logEventsGrid1',
                "alignment": 'center',
                "dataField": 'controlType',
                "dataType": 'string',
                "caption": lang['CONTROL_TYPE'],
            },
            {
				"id":	'logEventsGrid2',
                "alignment": 'center',
                "dataField": 'interval',
                "dataType": 'number',
                "caption": lang['INTERVAL']
            },
            {
				"id":	'logEventsGrid3',
                "alignment": 'center',
                "dataField": 'warnAt',
                "dataType": 'number',
                "caption": lang['WARN_AT']
            },
            {
				"id":	'logEventsGrid4',
                "alignment": 'center',
                "dataField": 'lifeLimited',
                "dataType": 'boolean',
                "caption": lang['LIFE_LIMITED'],
                "calculateCellValue": function (data) {
                    return (data.lifeLimited == 'T' || data.lifeLimited == true);
                },
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimit',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT'],
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitWarnAt',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_WARN_AT'],
            },
        ];
        return columns;
    }

    getEventTypeListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'logEventsGrid5',
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType": 'string',
                "caption": lang['EVENT_TYPE']
            },
            {
				"id":	'logEventsGrid6',
                "alignment": 'center',
                "dataField": 'description',
                "dataType": 'string',
                "caption": lang['DESCRIPTION']
            },
        ];
        return columns;
    }
}

