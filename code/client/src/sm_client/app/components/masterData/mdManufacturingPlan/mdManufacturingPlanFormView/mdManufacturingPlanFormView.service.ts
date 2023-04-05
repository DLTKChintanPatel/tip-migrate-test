// LINT_TAG C2C4E77C212D46BEBDB0FE8B320679AD5E8D1E908806ACA706A68E2EE47F22BA
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';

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
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang["PART_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang["PLAN_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'planApprovalStatus',
                "caption":   lang["PLAN_APPROVAL_STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'planningType',
                "caption":   lang["PLANNING_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'planningApprovalType',
                "caption":   lang["PLANNING_APPROVAL_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang["PLAN_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'priorPlanOnHold',
                "caption":   lang["PRIOR_PLAN_ON_HOLD"]
            },
            {
                "alignment": 'center',
                "dataField": 'auditRevision',
                "caption":   lang["AUDIT_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeNumber',
                "caption":   lang["ROUTE_NUMBER"]
            }
        ];

        return columns;
    }

}

