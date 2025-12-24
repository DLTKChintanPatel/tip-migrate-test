'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {GetAlternatePartListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getAlternatePartListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterAlternatePartsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getAlternatePartListForItemMaster(params: GetAlternatePartListRequestDTO) {
        return this.angularDataService.getAlternatePartListForItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    getAlternatePartsListGridColumns(lang: Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'itemMasterAlternatePartsGrid1',
                "alignment": 'center',
                "dataField": 'altPartSeqNo',
                "caption": lang['SEQUENCE_NUMBER']
            },
            {
				"id":	'itemMasterAlternatePartsGrid2',
                "alignment": 'center',
                "dataField": 'preferredPart',
                "caption": lang['PREFERRED_PART'],
                "dataType": 'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preferredPart == 'T' || data.preferredPart == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption": lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption": lang['SUPPLIER_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartRev',
                "caption": lang['SUPPLIER_PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption": lang['MANUFACTURER']
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption": lang['MANUFACTURER_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartRev',
                "caption": lang['MANUFACTURER_PART_REVISION'],
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption": lang['HOST_ORGANIZATION']
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption": lang['HOST_LAST_IMPORT_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption": lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption": lang['DATE_REVISED'],
                "dataType": "date"
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            }
        ];
        return columns;
    }

}
