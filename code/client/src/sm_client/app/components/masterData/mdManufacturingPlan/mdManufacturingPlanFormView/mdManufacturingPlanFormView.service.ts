// LINT_TAG C2C4E77C212D46BEBDB0FE8B320679AD5E8D1E908806ACA706A68E2EE47F22BA
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class MdManufacturingPlanFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getMemoText(params) {
        return this.angularDataService.getMemo(params).pipe(map(response => response.body ));
    }

    saveUpdateManufacturingPlan(params) {
        return this.angularDataService.saveUpdateManufacturingPlan(params).pipe(map(response => response.body ));
    }

    getSummaryChangesForPlan(params) {
        return this.angularDataService.getSummaryChangesForPlan(params).pipe(map(response => response.body ));
    }

    getManufacturingPlanAudits(params) {
        return this.angularDataService.getManufacturingPlanAudits(params).pipe(map(response => response.body ));
    }

    getMRUList(name: string, angularDataService: AngularDataService) {
        return angularDataService.getMRUList(name);
      }

    getAuditTrailListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> =  [
            {
				"id":	'mdManufacturingPlanFormViewGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid2',
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid3',
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid4',
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang["PLAN_APPROVAL_STATUS"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid5',
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang["PLANNING_TYPE"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid6',
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang["PLANNING_APPROVAL_TYPE"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid7',
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid8',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid9',
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang["DATE_REVISED"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid10',
                "alignment": 'center',
                "dataField": 'priorPlanOnHold',
                "caption":   lang["PRIOR_PLAN_ON_HOLD"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid11',
                "alignment": 'center',
                "dataField": 'auditRevision',
                "caption":   lang["AUDIT_REVISION"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid12',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'mdManufacturingPlanFormViewGrid13',
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang["ROUTE_NUMBER"]
            }
        ];

        return columns;
    }

}

