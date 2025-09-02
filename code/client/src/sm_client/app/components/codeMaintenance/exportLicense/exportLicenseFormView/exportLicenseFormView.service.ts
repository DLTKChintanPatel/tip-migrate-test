'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ExportLicenseGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseGetRequestDTO.model';
import { ExportLicenseUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ExportLicenseFormViewService {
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

    getMemo(params : MemoRequestDTO) {
        return this.angularDataService.getMemo(params);
            .pipe(map(response => response.body));
    }

    getStandardRemarkMemo(params : MemoRequestDTO) {
        return this.angularDataService.getStandardRemarkMemo(params);
            .pipe(map(response => response));
    }

    getExportLicenseAuditTrailData(params : ExportLicenseGetRequestDTO) {
        return this.angularDataService.getExportLicenseAuditTrailData(params);
            .pipe(map(response => response.body));
    }

    getExportLicenseAuditGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseFormViewGrid1',
                "alignment": 'center',
                "dataField": 'revision',
                "caption":   lang['REVISION']
            },
            {
				"id":	'exportLicenseFormViewGrid2',
                "alignment": 'center',
                "dataField": 'exportLicense',
                "caption":   lang['EXPORT_LICENSE']
            },
            {
				"id":	'exportLicenseFormViewGrid3',
                "alignment": 'center',
                "dataField": 'exportLicenseDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
				"id":	'exportLicenseFormViewGrid4',
                "alignment": 'center',
                "dataField": 'exportAgency',
                "caption":   lang['ISSUING_AGENCY']
            },
            {
				"id":	'exportLicenseFormViewGrid5',
                "alignment": 'center',
                "dataField": 'exportDestCountry',
                "caption":   lang['DESTINATION_COUNTRY']
            },
            {
				"id":	'exportLicenseFormViewGrid6',
                "alignment": 'center',
                "dataField": 'exportDatePrepared',
                "caption":   lang['DATE_PREPARED'],
                "dataType":  'date'
            },
            {
				"id":	'exportLicenseFormViewGrid7',
                "alignment": 'center',
                "dataField": 'exportDateValid',
                "caption":   lang['LICENSE_VALID_UNTIL']
            },
            {
				"id":	'exportLicenseFormViewGrid8',
                "alignment": 'center',
                "dataField": 'exportType',
                "caption":   lang['LICENSE_TYPE']
            },
            {
				"id":	'exportLicenseFormViewGrid9',
                "alignment": 'center',
                "dataField": 'pmddtcCode',
                "caption":   lang['PM_DDTC_APPLICANT_REGISTRANT_CODE']
            },
            {
				"id":	'exportLicenseFormViewGrid10',
                "alignment":          'center',
                "dataField":          'dateModified',
                "caption":            lang['DATE_REVISED'],
                // "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified),
                "dataType":           'date'
            },
            {
				"id":	'exportLicenseFormViewGrid11',
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['REVISED_BY']
            },
            {
				"id":	'exportLicenseFormViewGrid12',
                "alignment": 'center',
                "dataField": 'isLicenseDeleted',
                "caption":   lang['IS_LICENSE_DELETED']
            },
            {
				"id":	'exportLicenseFormViewGrid13',
                "alignment": 'center',
                "dataField": 'exportClassificationUs',
                "caption":   lang['EXPORT_CLASSIFICATION_US']
            },
            {
				"id":	'exportLicenseFormViewGrid14',
                "alignment": 'center',
                "dataField": 'exportClassificationUk',
                "caption":   lang['EXPORT_CLASSIFICATION_UK']
            }
        ]
        return columns;
    }

    getAuditLoginIdRelationListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseFormViewGrid15',
                "alignment":    'center',
                "dataField":    'loginid',
                "caption":      lang['LOGIN_ID'],
                "allowEditing": false,
            },
            {
				"id":	'exportLicenseFormViewGrid16',
                "alignment":          'center',
                "dataField":          'permission',
                "dataType":           'boolean',
                "caption":            lang['PERMISSION'],
                // "calculateCellValue": function (data) {
                //     let cellvalue = (data.permission == 'T' || data.permission == true) ? true : false;
                //     return cellvalue;
                // },
                //"setCellValue": function (rowData, value, currentRowData) {
                //     var newValue = (value == true ? true : false);
                //     this.defaultSetCellValue(rowData, newValue, currentRowData);
                // },
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'revision',
                "caption":      lang['REVISION'],
                "allowEditing": false
            },
            {
                "alignment":          'center',
                "dataField":          'dateModified',
                "dataType":           'date',
                "caption":            lang['DATE_REVISED'],
                "allowEditing":       false,
                // "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang['REVISED_BY'],
                "allowEditing": false
            }
        ]
        return columns;
    }

    getAuditUpperPartNumRelListColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseFormViewGrid17',
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang['UPPER_PART_NUM'],
            },
            {
				"id":	'exportLicenseFormViewGrid18',
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid19',
                "alignment":    'center',
                "dataField":    'partType',
                "allowEditing": false,
                "caption":      lang['PART_TYPE'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid20',
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang['REVISION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid21',
                "alignment":          'center',
                "dataField":          'dateRevised',
                "allowEditing":       false,
                "caption":            lang['DATE_REVISED'],
                "dataType":           'date',
                "cssClass":           'readonly',
                // "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
				"id":	'exportLicenseFormViewGrid22',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY'],
                "cssClass":     'readonly'
            }
        ]
        return columns;
    }

    getAuditLowerPartNumRelListColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseFormViewGrid23',
                "alignment":    'center',
                "dataField":    'partNumber',
                "allowEditing": false,
                "caption":      lang['LOWER_PART_NUM']
            },
            {
				"id":	'exportLicenseFormViewGrid24',
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid25',
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang['REVISION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid26',
                "alignment":          'center',
                "dataField":          'dateRevised',
                "allowEditing":       false,
                "caption":            lang['DATE_REVISED'],
                "dataType":           'date',
                "cssClass":           'readonly',
                // "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
				"id":	'exportLicenseFormViewGrid27',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY'],
                "cssClass":     'readonly'
            }
        ]
        return columns;
    }

    getCountryCodeExportRelListColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicenseFormViewGrid28',
                "alignment":    'center',
                "dataField":    'countryCode',
                "allowEditing": false,
                "caption":      lang['COUNTRY_CODE']
            },
            {
				"id":	'exportLicenseFormViewGrid29',
                "alignment":    'center',
                "dataField":    'countryName',
                "allowEditing": false,
                "caption":      lang['COUNTRY_NAME'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid30',
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang['REVISION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicenseFormViewGrid31',
                "alignment":          'center',
                "dataField":          'dateRevised',
                "allowEditing":       false,
                "caption":            lang['DATE_REVISED'],
                "dataType":           'date',
                "cssClass":           'readonly',
                // "calculateCellValue": data => this.angularDataService.dateToFrmtDateDetailed(data.dateModified)
            },
            {
				"id":	'exportLicenseFormViewGrid32',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY'],
                "cssClass":     'readonly'
            }
        ]
        return columns;
    }
}

