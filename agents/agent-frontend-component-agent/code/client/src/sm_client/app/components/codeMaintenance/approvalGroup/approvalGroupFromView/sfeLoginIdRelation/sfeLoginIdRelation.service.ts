// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApprGroupsRelUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprGroupsRelUpdateRequestDTO.model';
import { ApprGroupsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model';
import { FindFormLoginIdRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model';
import { removeApprGroupRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/removeApprGroupRelRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class SfeLoginIdRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }
    getRelationRecordList(params: ApprGroupsRequestDTO) {

        return this.angularDataService.getApprovalLoginIdRelation(params).pipe(
            map(response => response.body)
        )
    }
    updateSaveRelationRecord(params: ApprGroupsRelUpdateRequestDTO) {
        return this.angularDataService.updateApprovalLoginIdRelation(params).pipe(
            map(response => response.body)
        )
     }
    deleteRelationRecord(params: removeApprGroupRelRequestDTO) {
    return this.angularDataService.removeApprovalLoginIdRelation(params).pipe(
        map(response => response.body)
    )
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(
            map(response => response.body)
        )
    }

    
    getListGridColumns (lang) {
        let columns: TipGridColumn[] = [
            {
                "id":        'sfeloginid',
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang.LOGIN_ID,
                "editCellTemplate": 'loginIdEditTemplate',
                "cellTemplate": "loginIdViewTemplate",
            },
            {
                "id":           'sfefirstName',
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false
            },
            {
                "id":           'sfelastName',
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false
            },
            {
                "id":                 'sfeuseAsPrimary',
                "alignment":          'center',
                "dataField":          'useAsPrimary',
                "caption":            lang.PRIMARY_SFE_EMAIL_RECIPIENT,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.useAsPrimary == 'T' || data.useAsPrimary == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":                 'sfeuseAsEscalation',
                "alignment":          'center',
                "dataField":          'useAsEscalation',
                "caption":            lang.USE_FOR_SFE_ESCALATION,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.useAsEscalation == 'T' || data.useAsEscalation == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":                 'sfeappliesToApprovals',
                "alignment":          'center',
                "dataField":          'appliesToApprovals',
                "caption":            lang.APPLIES_TO_APPROVALS,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.appliesToApprovals == 'T' || data.appliesToApprovals == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":                 'sfeappliesToDashboard',
                "alignment":          'center',
                "dataField":          'appliesToDashboard',
                "caption":            lang.APPLIES_TO_DASHBOARD,
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.appliesToDashboard == 'T' || data.appliesToDashboard == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":                 'sfewhoModified',
                "alignment":          'center',
                "dataField":          'whoModified',
                "caption":            lang.REVISED_BY,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": function(data) {
                    let cellvalue = (data.whoModified) ? data.whoModified : null;
                    return cellvalue;
                }
            },
            {
                "id":                 'sfedateModified',
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang.DATE_REVISED,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.dateModified) ? this.angularDataService.dateToFrmtDateDetailed(data.dateModified) : null;
                    return cellvalue;
                },
                "dataType": 'date'
            },
            {
                "id":           'sfebusinessUnit',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

}
