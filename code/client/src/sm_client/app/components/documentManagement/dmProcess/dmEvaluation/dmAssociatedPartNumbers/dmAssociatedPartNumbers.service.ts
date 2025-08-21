// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GDmItemMasterRel } from 'src/sm_client/app/common/dataservice/domain/gDmItemMasterRel.model';
import { GDmItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmItemMasterRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';
import { DmProcessDomain } from '../../dmProcess.domain';
import { GDmVendorRelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gDmVendorRelRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { Observable } from 'rxjs';
import { SupplierPartNumberRelResponseDTO } from 'src/sm_client/app/common/dataservice/dto/supplierPartNumberRelResponseDTO.model';
import { ResultDTO } from 'src/sm_client/app/common/dataservice/dto/resultDTO.model';

@Injectable({
    providedIn: 'root',
})
export class DmAssociatedPartNumbersService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService, private domain: DmProcessDomain) {
    }

    getRelationRecordList() {
        return lodash.get(this.domain, "dmData.items", []) ;
    }

    updateSaveRelationRecord(params: GDmItemMasterRequestDTO): Observable<ResultDTO> {
        return this.angularDataService.updateSavedmAssocPartNumberRecord(params).pipe(map(response => response.body));
    }

    getSupplierPartNumberRelList(params: GDmItemMasterRequestDTO): Observable<SupplierPartNumberRelResponseDTO> {
        return this.angularDataService.getSupplierPartNumberRelList(params).pipe(map(response => response.body));
    }

    saveSupplierDMRelRecord(params: GDmVendorRelRequestDTO) {
        return this.angularDataService.updateSavedmAssociateRecord(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params: GDmItemMasterRel) {
        return this.angularDataService.deleteAssociatePartNumRecord(params)
            .pipe(map(response => response.body));
    }

    deleteSupplierDmRelationRecords(params: GDmVendorRelRequestDTO): Observable<ResultDTO> {
        return this.angularDataService.deleteAssociateSuplRecord(params).pipe(map(response => response.body));
    }

    getGridColumns(lang: Map<string, string>): Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'dmAssociatedPartNumbersGrid1',
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"],
                "cellTemplate": "partNumberViewTemplate",
                "editCellTemplate": "partNumberEditTemplate"
            },
            {
				"id":	'dmAssociatedPartNumbersGrid2',
                "alignment":    'center',
                "dataField":    'partDesc',
                "dataType":     'string',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid3',
                "alignment":    'center',
                "dataField":    'designAuthority',
                "dataType":     'string',
                "caption":      lang["DESIGN_AUTHORITY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid4',
                "alignment":    'center',
                "dataField":    'partGroup',
                "dataType":     'string',
                "caption":      lang["PART_GROUP"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid5',
                "alignment":    'center',
                "dataField":    'partCriticalityCode',
                "dataType":     'string',
                "caption":      lang["PART_CRITICALITY_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid6',
                "alignment":    'center',
                "dataField":    'commRefNum',
                "dataType":     'string',
                "caption":      lang["COMMODITY_CODE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid7',
                "alignment":    'center',
                "dataField":    'partBuyer',
                "dataType":     'string',
                "caption":      lang["BUYER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid8',
                "alignment":    'center',
                "dataField":    'partPlanner',
                "dataType":     'string',
                "caption":      lang["PLANNER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid9',
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang["DATE_REVISED"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'dmAssociatedPartNumbersGrid10',
                "alignment":    'center',
                "dataField":    'whoModified',
                "dataType":     'string',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
        ];
        return columns;
    }

    getSupplierPartNumberGridColumns(lang: Map<string, string>, isDeleting: boolean = false): TipGridColumn[] {
        let pnColumns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "caption":      lang['DESCRIPTION']
            }
        ];
        let otherColumns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'supplierNumber',
                "caption":      lang['SUPPLIER_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierName',
                "caption":      lang['SUPPLIER_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'siteCode',
                "caption":      lang['SUPPLIER_SITE_CODE_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang['PART_SUPPLIER_STATUS']
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang['HOST_ORGANIZATION']
            }
        ];
        return isDeleting ? otherColumns : [...pnColumns, ...otherColumns];
    }
    
    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }
}
