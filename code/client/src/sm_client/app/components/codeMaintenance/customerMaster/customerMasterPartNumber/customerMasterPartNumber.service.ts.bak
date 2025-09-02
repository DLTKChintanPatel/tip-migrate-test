'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {TipGridColumn} from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import {ItemMasterRequestDTO} from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import {CustomerMasterSavePartNumberRelRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterSavePartNumberRelRequestDTO.model";
import {CustomerMasterDeletePartNumberRelRequestDTO} from "src/sm_client/app/common/dataservice/dto/customerMasterDeletePartNumberRelRequestDTO.model";
import {SerialNumberRangeRequestDTO} from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class CustomerMasterPartNumberService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateCustomerPartRel(params: CustomerMasterSavePartNumberRelRequestDTO) {
        return this.angularDataService.saveUpdateCustomerPartRel(params).pipe(
            map(response => response.body)
        );
    }

    deleteCustomerPartRel(params: CustomerMasterDeletePartNumberRelRequestDTO) {
        return this.angularDataService.deleteCustomerPartRel(params).pipe(
            map(response => response.body)
        );
    }

    getValidateSerialPattern(params: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getValidateSerialPattern(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'customerMasterPartNumberGrid1',
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang['BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'customerMasterPartNumberGrid2',
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang['ORIGINATING_BUSINESS_UNIT'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'customerMasterPartNumberGrid3',
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang['PART_NUMBER'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'customerMasterPartNumberGrid4',
                "alignment":    'center',
                "dataField":    'partDesc',
                "caption":      lang['PART_DESCRIPTION'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
				"id":	'customerMasterPartNumberGrid5',
                "alignment":          'center',
                "caption":            lang['TRACE_BY_SERIAL_NUMBER'],
                "allowEditing":       false,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    return (data.pTraceBySerialNumber == 'T' || data.pTraceBySerialNumber == true);
                }
            },
            {
                "alignment":          'center',
                "caption":            lang['AUTO_ASSIGN_CUST_SN'],
                "allowEditing":       false,
                "dataType":           'boolean',
                "cssClass":           'readonly',
                "calculateCellValue": function (data) {
                    return (data.autoAssignSerial == 'T' || data.autoAssignSerial == true);
                }
            },
            {
                "alignment":    'center',
                "caption":      lang['SERIAL_NUMBER_CONTROL'],
                "allowEditing": false,
                "dataField":    'serEditButton',
                "cellTemplate": "editButtonViewTemplate"
            }
        ];
        return columns;
    }

}