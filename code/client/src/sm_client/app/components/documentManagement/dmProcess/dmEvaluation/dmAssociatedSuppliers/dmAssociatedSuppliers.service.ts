// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GDmVendorRel } from 'src/sm_client/app/common/dataservice/domain/gDmVendorRel.model';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import lodash from "lodash";

@Injectable({
    providedIn: 'root',
})
export class DmAssociatedSuppliersService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService, private domain: DmProcessDomain) {
    }

    getRelationRecordList() {
        return lodash.get(this.domain, "dmData.suppliers", []) ;
    }

    updateSaveRelationRecord(params: GDmVendorRelRequestDTO) {
        return this.angularDataService.updateSavedmAssociateRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: GDmVendorRel) {
        return this.angularDataService.deleteAssociateSuplRecord(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        // Populate with appropriate column configurations
        let columns: Array<TipGridColumn> = [
            {
				"id":	'dmAssociatedSuppliersGrid1',
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"],
                "cellTemplate": "supplierViewTemplate",
                "editCellTemplate": "supplierEditTemplate",
            },
            {
				"id":	'dmAssociatedSuppliersGrid2',
                "alignment":    'center',
                "dataField":    'vname',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid3',
                "alignment":    'center',
                "dataField":    'siteCode',
                "dataType":     'string',
                "caption":      lang["SITE_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid4',
                "alignment":    'center',
                "dataField":    'srCategory',
                "dataType":     'string',
                "caption":      lang["SR_CATEGORY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid5',
                "alignment":    'center',
                "dataField":    'vtype',
                "dataType":     'string',
                "caption":      lang["SUPPLIER_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid6',
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid7',
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedSuppliersGrid8',
                "alignment":          'center',
                "dataField":          'notification',
                "caption":            lang["NOTIFICATION"],
                "allowEditing":       true,
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.notification == 'T' || data.notification == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": (rowData, value) => {
                    var newValue = (value == true ? 'T' : 'F');
                    rowData.notification = newValue;
                }
            }
            
        ];
        return columns;
    }
}
