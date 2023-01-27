import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";


@Injectable({
    providedIn: 'root'
})
export class LoginIdProjectAccessService {

    constructor(private angularDataservice: AngularDataService) {};

    getListGridColumns(lang) {

        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'project',
                "caption":      lang.PROJECT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'contract',
                "caption":      lang.CONTRACT,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'priorityRating',
                "caption":      lang.PRIORITY,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "dataType":           'datetime'
            }
        ];
        return columns;
    }

    getHistoryGridColumns(lang) {
        
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "dataType":           'datetime',
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'recordStatus',
                "caption":   lang.RECORD_STATUS
            }
        ];

        return columns;
    }

    getAllBusinessUnitsGridColumns(lang) {
        const columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'projectAccess',
                "caption":   lang.PROJECT_ACCESS
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'priorityRating',
                "caption":   lang.PRIORITY
            }
        ];

        return columns;
    }

    getLoginIdProjectAccess(params) {
        return this.angularDataservice
            .getLoginIdProjectAccess(params)
             .pipe(
                map(response => response.body)
             )
    }

    getLoginIdProjectAccessAuditTrail(params) {
        return this.angularDataservice
            .getLoginIdProjectAccessAuditTrail(params)
            .pipe(
                map(response => response.body)
             )
    }

    getLoginIdProjectAccessAllBusinessUnits(params) {
        return this.angularDataservice
            .getLoginIdProjectAccessAllBusinessUnits(params)
            .pipe(
                map(response => response.body)
             )
    }

    addProjectAccess(newProjectAccessList) {
        const promises = newProjectAccessList.map(projectAccess => {
            return firstValueFrom(this.angularDataservice.addLoginIdProjectAccess({
                "loginId":      projectAccess.loginId,
                // "businessUnit": projectAccess.businessUnit, to do
                "project":      projectAccess.project
            }).pipe( map(response => response.body)));
        });

        return Promise.all(promises);
    }

    deleteProjectAccess(deletedProjectAccessList) {
        const promises = deletedProjectAccessList.map(projectAccess => {
            return firstValueFrom(this.angularDataservice.deleteLoginIdProjectAccess({
                "gProjectIdRelPk": projectAccess.gProjectIdRelPk
            }).pipe(map(response => response.body)));
        });

        return Promise.all(promises);
    }


    
}