'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseGetRequestDTO.model';
import { ExportLicenseUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class ExportLicenseLoginIdRelService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getExportLicenseData(params: ExportLicenseGetRequestDTO) {
        return this.angularDataService.getExportLicenseData(params);
          .pipe(map(response => response.body));
    }

    saveUpdateExportLicenseData(params: ExportLicenseUpdateRequestDTO) {
        return this.angularDataService.saveUpdateExportLicenseData(params);
            .pipe(map(response => response.body));
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseLoginIdRelGrid1',
                "alignment":        'center',
                "dataField":        'loginid',
                "caption":          lang['LOGIN_ID'],
                "allowEditing":     false,
                "cellTemplate":     "loginIdViewTemplate",
                "editCellTemplate": "loginIdEditTemplate",
            },
            {
				"id":	'exportLicenseLoginIdRelGrid2',
                "alignment":    'center',
                "dataField":    'firstname',
                "caption":      lang['FIRST_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'exportLicenseLoginIdRelGrid3',
                "alignment":    'center',
                "dataField":    'lastname',
                "caption":      lang['LAST_NAME'],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
				"id":	'exportLicenseLoginIdRelGrid4',
                "alignment":          'center',
                "dataField":          'permission',
                "dataType":           'boolean',
                "caption":            lang['PERMISSION'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.permission == 'T' || data.permission == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang['REVISION'],
                "allowEditing": false,
                "cssClass":     'readonly',
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "dataType":           'date',
                "caption":            lang['DATE_REVISED'],
                "allowEditing":       false,
                "cssClass":           'readonly',
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false,
                "cssClass":     'readonly',
            }
        ];
        return columns;
    }
}

