import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SupplierStatusUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusUpdateRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SmStatusUpdateService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getSupplierStatusGridColumns (lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SITE_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['SM_SUPPLIER_STATUS'],
                "cellTemplate": function (container, options) {
                    // TODO: ADD Implementation.....container[0].innerText = options.data.supplierStatus ? options.data.supplierStatus : "";
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'newStatus',
                "caption":      lang['SM_MRP_STATUS']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'statusDescription',
                "caption":      lang['MRP_DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'creason',
                "caption":   lang['REASON_STATUS_CHANGED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang['REVISED_BY'],
                "cellTemplate": (container, options) => {
                    // if (options.data.loginid) {
                    //     container.append(`${options.data.loginid} `);
                    //     container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                    // } TODO- Implement
                }
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'CDatetime',
                "dataType":     'date',
                "caption":      lang['DATE_REVISED']
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }

    saveSupplierStatus(query: SupplierStatusUpdateRequestDTO, hideLoadPanel: boolean) {
        return this.angularDataService.saveSupplierStatus(query, hideLoadPanel).pipe(map(result => result.body));
    }

}