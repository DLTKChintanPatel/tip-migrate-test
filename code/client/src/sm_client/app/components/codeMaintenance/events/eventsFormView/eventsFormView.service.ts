// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {
    GetEventPartNumberRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventPartNumberRelListRequestDTO.model";
import {map} from "rxjs/operators";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class EventsFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getEventAudit(params: EventListRequestDTO) {
        return this.angularDataService.getEventAudit(params).pipe(
            map(response => response.body)
        );
    }

    getAuditListGridColumns(lang: Map<string, string>) : Array<TipGridColumn> {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'eventsFormViewGrid1',
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang['REVISION']
            },            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang['EVENT_TYPE']
            },
            {
				"id":	'eventsFormViewGrid2',
                "alignment": 'center',
                "dataField": 'description',
                "dataType":  'string',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'eventsFormViewGrid3',
                "alignment":          'center',
                "dataField":          'cascadeEvent',
                "dataType":           'boolean',
                "caption":            lang['CASCADE_EVENT'],
                "calculateCellValue": (data) => {
                    return (data.cascadeEvent == 'T' || data.cascadeEvent == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntervalItems',
                "dataType":           'boolean',
                "caption":            lang['INCREMENT_INTERVAL_ITEMS'],
                "calculateCellValue": (data) => {
                    return (data.incrIntervalItems == 'T' || data.incrIntervalItems == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemHours',
                "dataType":           'boolean',
                "caption":            `${lang['INCREMENT_INTERVAL_ITEMS']} - ${lang['HOURS']}`,
                "calculateCellValue": (data) => {
                    return (data.incrIntItemHours == 'T' || data.incrIntItemHours == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemUse',
                "dataType":           'boolean',
                "caption":            `${lang['INCREMENT_INTERVAL_ITEMS']} - ${lang['USE']}`,
                "calculateCellValue": (data) => {
                    return (data.incrIntItemUse == 'T' || data.incrIntItemUse == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntervalItems',
                "dataType":           'boolean',
                "caption":            lang['RESET_INTERVAL'],
                "calculateCellValue": (data) => {
                    return (data.resetIntervalItems == 'T' || data.resetIntervalItems == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemHours',
                "dataType":           'boolean',
                "caption":            `${lang['RESET_INTERVAL']} - ${lang['HOURS']}`,
                "calculateCellValue": (data) => {
                    return (data.resetIntItemHours == 'T' || data.resetIntItemHours == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemUse',
                "dataType":           'boolean',
                "caption":            `${lang['RESET_INTERVAL']} - ${lang['USE']}`,
                "calculateCellValue": (data) => {
                    return (data.resetIntItemUse == 'T' || data.resetIntItemUse == true);
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegAdvInterval',
                "dataType":           'boolean',
                "caption":            `${lang['INCREMENT_USE_SEGMENTS']} - ${lang['ADVANCE_INTERVAL']}`,
                "calculateCellValue": (data) => {
                    return (data.incrUseSegAdvInterval == 'T' || data.incrUseSegAdvInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegResetInterval',
                "dataType":           'boolean',
                "caption":            `${lang['INCREMENT_USE_SEGMENTS']} - ${lang['RESET_INTERVAL']}`,
                "calculateCellValue": (data) => {
                    return (data.incrUseSegResetInterval == 'T' || data.incrUseSegResetInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegAdvInterval',
                "dataType":           'boolean',
                "caption":            `${lang['INCREMENT_HOURS_SEGMENTS']} - ${lang['ADVANCE_INTERVAL']}`,
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegAdvInterval == 'T' || data.incrHoursSegAdvInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegResetInterval',
                "dataType":           'boolean',
                "caption":            `${lang['INCREMENT_HOURS_SEGMENTS']} - ${lang['RESET_INTERVAL']}`,
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegResetInterval == 'T' || data.incrHoursSegResetInterval == true) ? true : false;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang['DATE_REVISED']
            },
        ];
        return columns;
    }
}

