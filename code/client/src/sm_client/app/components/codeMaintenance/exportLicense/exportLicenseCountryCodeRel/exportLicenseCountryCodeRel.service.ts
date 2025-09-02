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
  
export class ExportLicenseCountryCodeRelService {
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
				"id":	'exportLicenseCountryCodeRelGrid1',
                "alignment":       'center',
                "dataField":       'countryCode',
                "allowEditing":    true,
                "caption":         lang['COUNTRY_CODE'],
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang['COUNTRY_CODE_REQUIRED']
                    }
                ],
                "cellTemplate":     "countryCodeViewTemplate",
                "editCellTemplate": "countryCodeEditTemplate"
            },
            {
				"id":	'exportLicenseCountryCodeRelGrid2',
                "alignment":    'center',
                "dataField":    'countryName',
                "allowEditing": false,
                "caption":      lang['COUNTRY_NAME'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseCountryCodeRelGrid3',
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang['REVISION'],
                "cssClass":     'readonly',
            },
            {
				"id":	'exportLicenseCountryCodeRelGrid4',
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang['DATE_REVISED'],
                "dataType":     'date',
                "cssClass":     'readonly',
                // calculateCellValue: data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
				"id":	'exportLicenseCountryCodeRelGrid5',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY'],
                "cssClass":     'readonly',
            }
        ];
        return columns;
    }
}

