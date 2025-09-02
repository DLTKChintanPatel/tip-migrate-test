import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { SrValidStatus } from "src/sm_client/app/common/dataservice/domain/srValidStatus.model";
import { SupplierStatusUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierStatusUpdateRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: "root"
})
export class SmStatusUpdateService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getSupplierStatusGridColumns (lang: Map<string, string>, statusCodes: SrValidStatus[]): TipGridColumn[] {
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
                "allowEditing": true,
                "cellTemplate": (container, options) => {
                    $(container)[0].innerText = options.data.statusDescription ? options.data.supplierStatus + ' - ' + options.data.statusDescription : options.data.supplierStatus;
                },
                "lookup": {
                    "dataSource":  statusCodes,
                    "valueExpr":   'supplierStatus',
                    "displayExpr": (item) => {
                        if (item) {
                            return item.supplierStatus + (item.statusDesc ? " - " + item.statusDesc : "");
                        }
                    }
                },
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
                "caption":   lang['REASON_STATUS_CHANGED'],
                "allowEditing": true
            },
            {
                "allowEditing": false,
                "cssClass":     'readonly',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang['REVISED_BY'],
                "cellTemplate": 'loginidViewTemplate',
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