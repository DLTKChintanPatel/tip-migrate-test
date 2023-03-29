'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { DMCategoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCategoryRequestDTO.model';
import { DMCatToApprovalsUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dMCatToApprovalsUpdateRequestDTO.model';
import { DMCategoryUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dMCategoryUpdateRequestDTO.model';
import { DmCatToApprovalsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmCatToApprovalsRequestDTO.model';
import { DmCategoryDomain } from '../dmCategory.domain';

@Injectable({
    providedIn: 'root',
})
export class DmCategoryFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService, private domain: DmCategoryDomain) {
        this.angularDataService = angularDataService;
    }

    getDMCatToApprovalList(params: DMCategoryRequestDTO) {
        return this.angularDataService.getDMCatToApprovalList(params).pipe(
            map(response => response.body)
        );
    }

    updateDMCatToApproval(params: DMCatToApprovalsUpdateRequestDTO) {
        return this.angularDataService.updateDMCatToApproval(params).pipe(
            map(response => response.body)
        );
    }

    deleteDMCatToApprovalRecord(params: DmCatToApprovalsRequestDTO) {
        return this.angularDataService.deleteDMCatToApprovalRecord(params).pipe(
            map(response => response.body)
        );
    }

    saveDmCategoryData(params: DMCategoryUpdateRequestDTO) {
        return this.angularDataService.saveDmCategoryData(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>, readOnly: boolean) {
        let columns : Array<TipGridColumn> = [
            {
                "dataField":           'dmCategory',
                "visible":             false,
                "allowEditing":        false,
                "showInColumnChooser": false
            },
            {
                "dataField":           'businessUnit',
                "visible":             false,
                "allowEditing":        false,
                "showInColumnChooser": false
            },
            {
                "dataField":           'dmCatToAprovalsPk',
                "visible":             false,
                "allowEditing":        false,
                "showInColumnChooser": false
            },
            {
                "alignment":    'center',
                "dataField":    'approvalGroup',
                "caption":      lang['PERSON_APPROVAL_GROUP'],
                "allowEditing": !readOnly && !this.domain.isRecordEdited(),
                "cellTemplate": "approvalGroupViewTemplate",
                "editCellTemplate": "approvalGroupEditTemplate"
            },
            {
                "alignment":    'center',
                "dataType":     'number',
                "dataField":    'asmntOrder',
                "caption":      lang['ASSIGNMENT_ORDER'],
                "allowEditing": !readOnly && !this.domain.isRecordEdited()
            },
            {
                "alignment":          'center',
                "dataField":          'approvals',
                "caption":            lang['APPROVAL'],
                "allowEditing":       !readOnly && !this.domain.isRecordEdited(),
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang['NOTIFICATION'],
                "allowEditing":       !readOnly && !this.domain.isRecordEdited(),
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
        ];
        return columns;
    }
}

