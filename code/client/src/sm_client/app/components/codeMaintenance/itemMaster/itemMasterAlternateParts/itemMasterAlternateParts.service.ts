'use strict';

import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {CustomerMasterSaveAddressRequestDTO} from "../../../../common/dataservice/dto/customerMasterSaveAddressRequestDTO.model";
import {CustomerMasterDeleteAddressRequestDTO} from "../../../../common/dataservice/dto/customerMasterDeleteAddressRequestDTO.model";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {GetAlternatePartListRequestDTO} from "../../../../common/dataservice/dto/getAlternatePartListRequestDTO.model";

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
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'altPartSeqNo',
                "caption":   lang['SEQUENCE_NUMBER']
            },
            {
                "alignment":          'center',
                "dataField":          'preferredPart',
                "caption":            lang['PREFERRED_PART'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.preferredPart == 'T' || data.preferredPart == true ) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartNumber',
                "caption":   lang['SUPPLIER_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierPartRev',
                "caption":   lang['SUPPLIER_PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang['MANUFACTURER']
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartNumber',
                "caption":   lang['MANUFACTURER_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'mfgPartRev',
                "caption":   lang['MANUFACTURER_PART_REVISION'],
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang['HOST_ORGANIZATION']
            },
            {
                "alignment": 'center',
                "dataField": 'hostLastImportDate',
                "caption":   lang['HOST_LAST_IMPORT_DATE']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang['DATE_REVISED'],
                "dataType":  "date"
            },
        ];
        return columns;
    }

}