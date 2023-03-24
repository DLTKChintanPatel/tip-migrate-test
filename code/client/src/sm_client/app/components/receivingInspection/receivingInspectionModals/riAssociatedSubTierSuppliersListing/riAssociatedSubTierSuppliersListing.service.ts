// LINT_TAG 62E8FE1C7B4E0811940288DB3DFBA7DD605A1B23B25A518A33249D7F30F19B2D
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { FindSupplierRequestDTO } from "src/sm_client/app/common/dataservice/dto/findSupplierRequestDTO.model";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";
@Injectable({
    providedIn: 'root',
})
export class RIAssociatedSubTierSuppliersListingService {
    constructor(public angularDataService: AngularDataService) {}

    getAssociatedSubTierSuppliersGridColumns(lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'associatedToReceipt',
                "dataType":     "boolean",
                "allowEditing": true,
                "caption":      lang['ASSOCIATED_TO_RECEIPT']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierName',
                "cssClass":  'readonly',
                "caption":   lang['SUPPLIER_NAME'],
                "cellTemplate": "supplierViewTemplate",
                "editCellTemplate": "supplierEditTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'tier',
                "allowEditing": false,
                "cssClass":     'readonly',
                "caption":      lang['TIER']
            },
            {
                "alignment":     'center',
                "dataField":     'supplierNumber',
                "cssClass":      'readonly',
                "caption":       lang['SUPPLIER_NUMBER'],
                "customizeText": (e) => e.value ? e.value.toString().toUpperCase() : null,
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      lang['SM_SUPPLIER_STATUS']
            },
            {
                "alignment":    'center',
                "dataField":    'mrpstatus',
                "cssClass":     'readonly',
                "allowEditing": false,
                "caption":      ['SM_MRP_STATUS']
            },
        ];
        return columns;
    }
   
}

