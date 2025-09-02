'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ExportLicenseGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseGetRequestDTO.model';
import { ExportLicenseUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { SnBomLowerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/snBomLowerRequestDTO.model';
import { TcBOMUpperRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcBOMUpperRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
  
export class ExportLicensePartNumberRelService {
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

    getAllLowerLevelPartList(params: SnBomLowerRequestDTO) {
        return this.angularDataService.getAllLowerLevelPartList(params).pipe(
          map(response => response.body)
        );
    }

    getTraceableBOMUpper(params: TcBOMUpperRequestDTO) {
        return this.angularDataService.getTraceableBOMUpper(params).pipe(
            map(response => response.body)
          );
    }

    getBomPartRevListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicensePartNumberRelGrid1',
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'exportLicensePartNumberRelGrid2',
                "alignment": "center",
                "dataField": 'ulPartRev',
                "caption":   lang['PART_REVISION']
            },
            {
				"id":	'exportLicensePartNumberRelGrid3',
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang['WORK_ORDER']
            }
        ];
        return columns;
    }

    getUpperPartNumberListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'exportLicensePartNumberRelGrid4',
                "alignment":       'center',
                "dataField":       'partNumber',
                "allowEditing":    true,
                "caption":         lang['UPPER_PART_NUMBER'],
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang['PART_NUMBER_REQUIRED']
                    }
                ],
                "cellTemplate":     "partNumberViewTemplate",
                "editCellTemplate": "partNumberEditTemplate",
            },
            {
				"id":	'exportLicensePartNumberRelGrid5',
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicensePartNumberRelGrid6',
                "alignment":    'center',
                "dataField":    'partType',
                "allowEditing": false,
                "caption":      lang['PART_TYPE'],
                "cssClass":     'readonly'
            },
            {
				"id":	'exportLicensePartNumberRelGrid7',
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang['REVISION'],
                "cssClass":     'readonly',
            },
            {
				"id":	'exportLicensePartNumberRelGrid8',
                "alignment":          'center',
                "dataField":          'dateModified',
                "allowEditing":       false,
                "caption":            lang['DATE_REVISED'],
                "dataType":           'date',
                "cssClass":           'readonly',
            },
            {
				"id":	'exportLicensePartNumberRelGrid9',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY'],
                "cssClass":     'readonly',
            }
        ];
        return columns;
    }

    getLowerPartNumberListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "id":              'elpartNumber',
                "alignment":       'center',
                "dataField":       'partNumber',
                "allowEditing":    true,
                "caption":         lang['LOWER_PART_NUMBER'],
                "validationRules": [
                    {
                        "type":    "required",
                        "message": lang['PART_NUMBER_REQUIRED']
                    }
                ],
                "cellTemplate":     "lowerPartNumberViewTemplate",
                "editCellTemplate": "lowerPartNumberEditTemplate",
            },
            {
                "id":           'elpartDesc',
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION'],
                "cssClass":     'readonly'
            },
            {
                "id":           'elrevision',
                "alignment":    'center',
                "dataField":    'revision',
                "allowEditing": false,
                "caption":      lang['REVISION'],
                "cssClass":     'readonly',
            },
            {
                "id":                 'eldateModified',
                "alignment":          'center',
                "dataField":          'dateModified',
                "allowEditing":       false,
                "caption":            lang['DATE_REVISED'],
                "dataType":           'date',
                "cssClass":           'readonly',
            },
            {
                "id":           'elwhoModified',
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

