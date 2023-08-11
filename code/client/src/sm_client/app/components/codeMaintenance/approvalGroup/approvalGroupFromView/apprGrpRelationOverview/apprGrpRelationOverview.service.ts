import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ApprGroupsRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";





@Injectable({
    providedIn: 'root'
})
export class ApprGrpRelationOverviewService {
    constructor(private angularDataService: AngularDataService) {};

    getApprGrpRelationOverview(params: ApprGroupsRequestDTO) {

        return this.angularDataService.getApprGrpRelationOverview(params).pipe(
            map(response => response.body)
        )
    }

    getListGridColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "id":           'loginid',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang.LOGIN_ID
            },
            {
                "id":           'firstname',
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang.FIRST_NAME
            },
            {
                "id":           'lastname',
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang.LAST_NAME
            },
            {
                "id":           'personnelTitle',
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION
            },
            {
                "id":           'phone',
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE
            },
            {
                "id":           'phoneExtension',
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION
            },
            {
                "id":           'email',
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL
            },
            {
                "id":           'securityGroupRelation',
                "alignment":    'center',
                "dataField":    'securityGroupRelation',
                "caption":      lang.SECURITY_GROUP_RELATION,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.securityGroupRelation == 'T' || data.securityGroupRelation == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":           'securityGroup',
                "alignment":    'center',
                "dataField":    'securityGroup',
                "caption":      lang.SECURITY_GROUP
            },
            {
                "id":           'approvalGroupRelation',
                "alignment":    'center',
                "dataField":    'approvalGroupRelation',
                "caption":      lang.APPROVAL_GROUP_RELATION,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.approvalGroupRelation == 'T' || data.approvalGroupRelation == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":           'appliesToCa',
                "alignment":    'center',
                "dataField":    'appliesToCa',
                "caption":      lang.APPLIES_TO_CA,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":           'appliesToNc',
                "alignment":    'center',
                "dataField":    'appliesToNc',
                "caption":      lang.APPLIES_TO_NC,
                "dataType": 'boolean',
                calculateCellValue: function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
                setCellValue: function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "id":           'businessUnit',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

}