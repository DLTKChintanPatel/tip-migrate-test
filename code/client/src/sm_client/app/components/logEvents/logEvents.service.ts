// LINT_TAG 863D97F804B38F2E7E1F545A1EB211E7A5CF7E92967B7D4B567A158D4CDA4866
'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {LogEventSummaryListRequestDTO} from "../../common/dataservice/dto/logEventSummaryListRequestDTO.model";
import {EventUpdateRequestDTO} from "../../common/dataservice/dto/eventUpdateRequestDTO.model";
import {EventListRequestDTO} from "../../common/dataservice/dto/eventListRequestDTO.model";
import {TipGridColumn} from "../tipBasicComponents/grid/grid.types";
import {GetIntervalControlRequestDTO} from "../../common/dataservice/dto/getIntervalControlRequestDTO.model";
import {EventAuditAtRevisionRequestDTO} from "../../common/dataservice/dto/eventAuditAtRevisionRequestDTO.model";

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
                "alignment": 'center',
                "dataField": 'controlType',
                "dataType": 'string',
                "caption": lang['CONTROL_TYPE'],
            },
            {
                "alignment": 'center',
                "dataField": 'interval',
                "dataType": 'number',
                "caption": lang['INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'warnAt',
                "dataType": 'number',
                "caption": lang['WARN_AT']
            },
            {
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
                // "cellTemplate": (container, options) => {
                //     container.append(`${options.data.lifeLimit || options.data.lifeLimit == 0 ? options.data.lifeLimit : ''}`);
                // }
            },
            {
                "alignment": 'center',
                "dataField": 'lifeLimitWarnAt',
                "dataType": 'number',
                "caption": lang['LIFE_LIMIT_WARN_AT'],
                // "cellTemplate": (container, options) => {
                //     container.append(`${options.data.lifeLimitWarnAt || options.data.lifeLimitWarnAt == 0 ? options.data.lifeLimitWarnAt : ''}`);
                // }
            },
        ];
        return columns;
    }

    getEventTypeListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType": 'string',
                "caption": lang['EVENT_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "dataType": 'string',
                "caption": lang['DESCRIPTION']
            },
        ];
        return columns;
    }
}

