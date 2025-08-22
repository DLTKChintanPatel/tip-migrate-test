// LINT_TAG C257FDF375594D8F74C0113A2BF33C569346E85CB8E18D74AD56449E0354B2A4
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class SpecificInstructionListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang : Map<string, string>) {
        let self = this;
        let columns: Array<TipGridColumn> = [
            {
				"id":	'specificInstructionListGrid1',
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
				"id":	'specificInstructionListGrid2',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'specificInstructionListGrid3',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
				"id":	'specificInstructionListGrid4',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang["WORK_ORDER"]
            },
            {
				"id":	'specificInstructionListGrid5',
                "alignment": 'center',
                "dataField": 'specInstOrder',
                "caption":   lang["DISPLAY_ORDER"]
            },
            {
				"id":	'specificInstructionListGrid6',
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
				"id":	'specificInstructionListGrid7',
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"]
            },
            {
				"id":	'specificInstructionListGrid8',
                "alignment": 'center',
                "dataField": 'specInstRev',
                "caption":   lang["REVISION"]
            },
            {
				"id":	'specificInstructionListGrid9',
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang["ROUTE_CODE"]
            },
            {
				"id":	'specificInstructionListGrid10',
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang["ROUTING_NUMBER"]
            },
            {
				"id":	'specificInstructionListGrid11',
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "format":    'MM/dd/yyyy hh:mm',
                "caption":   lang["DATE_REVISED"]
            },
            {
				"id":	'specificInstructionListGrid12',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'specificInstructionListGrid13',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'specificInstructionListGrid14',
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
				"id":	'specificInstructionListGrid15',
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            },
            {
				"id":	     'specificInstructionListGrid16',
                "alignment": 'center',
                "dataField": 'specInstSn',
                "caption":   lang["SEQUENCE_NUMBER"]
            }
        ];
        return columns;
    }

    dateToFrmtDate(dateObj) {
        let date = new Date(dateObj);
        var str = "" + (date.getMonth() + 1);
        var pad = "00";
        var month = pad.substring(0, pad.length - str.length) + str;
        str = "" + date.getDate();
        var day = pad.substring(0, pad.length - str.length) + str;
        pad = "0000";
        str = "" + date.getFullYear();
        var year = pad.substring(0, pad.length - str.length) + str;
        let frmtDate = (month + '/' + day + '/' +  year);
        return frmtDate;
    }

    getSnSetup () {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body ));
    }

    getSpecificInstructiosForPlan(params) {
        return this.angularDataService.getSpecificInstructiosForPlan(params).pipe(map(response => response.body ));
    }

    getSpecificInstructionQueryResult(params) {
        return this.angularDataService.getSpecificInstructionQueryResult(params).pipe(map(response => response.body ));
    }

    saveOrUpdateSpecificInstructionData(params) {
        return this.angularDataService.saveOrUpdateSpecificInstructionData(params).pipe(map(response => response.body ));
    }
}

