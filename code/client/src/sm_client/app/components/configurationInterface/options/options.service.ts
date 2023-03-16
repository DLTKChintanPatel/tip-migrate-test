import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ActiveDirectoryConnectionTestReqDTO } from "src/sm_client/app/common/dataservice/dto/activeDirectoryConnectionTestReqDTO.model";
import { ActiveDirectoryStgTableMapReqDTO } from "src/sm_client/app/common/dataservice/dto/activeDirectoryStgTableMapReqDTO.model";
import { UpdateAgentStatusViewRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateAgentStatusViewRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";


@Injectable({
    providedIn: 'root'
})
export class OptionsService {
    constructor(private angularDataService: AngularDataService) {};

    saveAgentsInfo(params: UpdateAgentStatusViewRequestDTO) {
        return this.angularDataService.saveAgentsInfo(params).pipe(
            map(response => response.body)
        )
    }

    getGridAgentWipOperationColumns(lang, context) {
        let columns: TipGridColumn[] = [
            {
                "alignment":          'center',
                "dataField":          'RSTATUS',
                "caption":            lang.STATUS,
                "dataType":           "boolean",
                "calculateCellValue": (rowData) => {
                    return rowData.RSTATUS == 'T' ? true : false;
                },
                "setCellValue": (newData, value) => {
                    console.log(newData);
                    newData.RSTATUS = value == true ? 'T' : 'F';
                }
            },
            {
                "alignment": 'center',
                "dataField": 'InvOrg',
                "caption":   lang.INV_ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'WIPOperation',
                "dataType":  'number',
                "caption":   lang.WIP_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'WIPTransType',
                "caption":   lang.TRANSACTION_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'SNAssignOperation',
                "caption":      lang.SN_ASSIGN_OPERATIONS,
                "cellTemplate":  'SNAssignOperationViewTemplate',
                "editCellTemplate": 'SNAssignOperationEditTemplate'
                // "cellTemplate": (cellElement, cellInfo) => {
                //     $('<div>')
                //         .appendTo(cellElement)
                //         .dxRadioGroup({
                //             "items": [ {
                //                 "text": lang.ASSIGN,
                //                 "id":   'A'
                //             }, {
                //                 "text": lang.UNASSIGN,
                //                 "id":   'U'
                //             } ],
                //             "valueExpr": 'id',
                //             "value":     cellInfo.data.SNAssignOperation == 'A' ? 'A' : 'U',
                //             "layout":    'horizontal',
                //             "readOnly":  true
                //         });
                // },
                // "editCellTemplate": (cellElement, cellInfo) => {
                //     $('<div>')
                //         .appendTo(cellElement)
                //         .dxRadioGroup({
                //             "items": [ {
                //                 "text": lang.ASSIGN,
                //                 "id":   'A'
                //             }, {
                //                 "text": lang.UNASSIGN,
                //                 "id":   'U'
                //             } ],
                //             "valueExpr":      'id',
                //             "value":          cellInfo.data.SNAssignOperation == 'A' ? 'A' : 'U',
                //             "layout":         'horizontal',
                //             "readOnly":       false,
                //             "onValueChanged": (e) => {
                //                 cellInfo.setValue(e.value);
                //                 // context.domain.recordEdited = true;
                //             }
                //         });
                // }
            },
        ];
        return columns;
    }

    getSAPVendorGridColumns(lang, self) {
        let columns: TipGridColumn[] = [
            {
                "alignment":       'center',
                "dataField":       'purchasingOrganization',
                "caption":         lang.PURCHASING_ORGANIZATION,
                "validationRules": [
                    {
                        "type":               'custom',
                        // "context":            self, // to do
                        "validationCallback": self.validateSAPVendorOptionPurchasingOrg
                    } ],
            },
            {
                "alignment":       'center',
                "dataField":       'companyCode',
                "caption":         lang.COMPANY_CODE,
                "validationRules": [
                    {
                        "type":               'custom',
                        // "context":            self, // to do
                        "validationCallback": self.validateSAPVendorOptionCompanyCode
                    } ],
            },
        ];
        return columns;
    }

    getActiveDirectoryPersonnelDBMapGridColumns(lang, self, allowEdit) {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'DatabaseField',
                "caption":      lang.DATABASE_FIELD,
                "allowEditing": false
            },
            {
                "alignment":        'center',
                "dataField":        'ActiveDirectoryField',
                "caption":          lang.ACTIVE_DIRECTORY_FIELD,
                "allowEditing":     allowEdit,
                // "cellTemplate":     'ActiveDirectoryFieldViewTemplate',
                "editCellTemplate": 'ActiveDirectoryFieldEditTemplate',
                // "editCellTemplate": (cellElement, cellInfo) => {
                //     $('<div>')
                //         .appendTo(cellElement)
                //         .dxSelectBox({
                //             "dataSource":        self.activeDirectoryAttributesList,
                //             "readOnly":          cellInfo.data.DatabaseField == 'TM_SUPERVISOR' || cellInfo.data.DatabaseField == 'AC_SUPERVISOR',
                //             "value":             cellInfo.data.ActiveDirectoryField,
                //             "searchEnabled":     true,
                //             "acceptCustomValue": true,
                //             "onValueChanged":    (e) => {
                //                 cellInfo.setValue(e.value);
                //             }
                //         });
                // } // to do
            },
        ];
        return columns;
    }

    getStgTableColumnsAndActiveDirMapping(params: ActiveDirectoryStgTableMapReqDTO) {
        return this.angularDataService.getStgTableColumnsAndActiveDirMapping(params).pipe(
            map(response => response.body)
        );
    }

    testActiveDirectoryConnection(params: ActiveDirectoryConnectionTestReqDTO) {
        return this.angularDataService.testActiveDirectoryConnection(params).pipe(
            map(response => response.body)
        );
    }


    getAgentServers() {
        return this.angularDataService.getAgentServers().pipe(
            map(response => response.body)
        )
    }

    getActiveDirectoryAttributesList(params: ActiveDirectoryConnectionTestReqDTO) {
        return this.angularDataService.getActiveDirectoryAttributesList(params).pipe(
            map(response => response.body)
        )
    }
}