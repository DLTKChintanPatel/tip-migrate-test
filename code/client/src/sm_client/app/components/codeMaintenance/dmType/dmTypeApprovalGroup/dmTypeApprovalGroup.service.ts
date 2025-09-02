import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DmTypeToAprovals } from 'src/sm_client/app/common/dataservice/domain/dmTypeToAprovals.model';
import { DmTypeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeRequestDTO.model';
import { DmTypeToAprovalsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmTypeToAprovalsRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class DmTypeApprovalGroupService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params: DmTypeRequestDTO) {
        return this.angularDataService.getDmTypeToAprovalsList(params);
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params: DmTypeToAprovalsRequestDTO) {
        return this.angularDataService.saveOrUpdateDmTypeToApprovals(params);
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: DmTypeToAprovals) {
        return this.angularDataService.deleteDmTypeToApprovals(params);
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'approvalGroup',
                "caption":          lang["LOGIN_ID_APPROVAL_GROUP"],
                "cellTemplate":     "groupIdViewTemplate",
                "editCellTemplate": "groupIdEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'asmntOrder',
                "caption":      lang["ASSIGNMENT_ORDER"],
                "allowEditing": true,
                "dataType":     'number',
            },
            {
                "alignment":          'center',
                "dataField":          'approvals',
                "caption":            lang["APPROVAL"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.approvals == 'T' || data.approvals == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang["NOTIFICATION"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function(rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
