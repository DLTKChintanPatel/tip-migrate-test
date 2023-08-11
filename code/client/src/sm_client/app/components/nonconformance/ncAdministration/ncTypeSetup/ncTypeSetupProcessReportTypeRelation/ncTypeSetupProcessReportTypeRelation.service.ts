// LINT_TAG 3570CE128B6B4D9733315BCA19857E4CB5B734BD80D64DD40F1705E74D664E2D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { RelationTabServiceInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabService.interface';

@Injectable({
    providedIn: 'root',
})
export class NcTypeSetupProcessReportTypeRelationService implements RelationTabServiceInterface {
    constructor(private angularDataService: AngularDataService) {
    }

    getRelationRecordList(params) {
        return this.angularDataService.getNcTypeToNcProcessReportType(params)
            .pipe(map(response => response.body));
    }

    updateSaveRelationRecord(params) {
        return this.angularDataService.createUpdateDeleteNcTypeToNcProcReportType(params)
            .pipe(map(response => response.body));
    }

    deleteRelationRecord(params) {
        return this.angularDataService.createUpdateDeleteNcTypeToNcProcReportType(params)
            .pipe(map(response => response.body));
    }

    getGridColumns(self) {
        let lang = self.vari[0];
        let columns: Array<TipGridColumn> = [
            {
				"id":	'ncTypeSetupProcessReportTypeRelationGrid1',
                "alignment":    'center',
                "dataField":    'ncRptType',
                "allowEditing": true,
                "caption":      lang.REPORT_SETUP_TYPE,
                "lookup": {
                    "dataSource": (options) => {
                        let dataSourceConfiguration = {
                            "store": self.domain.processReportList
                        };
                        return dataSourceConfiguration;
                    },
                    "valueExpr":   'ncRptType',
                    "displayExpr": 'ncRptType'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ncRptIntExt',
                "allowEditing": false,
                "caption":      lang.NC_RPT_INT_EXT,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportNew',
                "allowEditing":       false,
                "caption":            lang.APPLY_TO_NEW,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportNew == "T" || data.allowReportNew == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportSpr',
                "caption":            lang.APPLY_TO_SPR,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportSpr == "T" || data.allowReportSpr == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWpd',
                "caption":            lang.APPLY_TO_WPD,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportWpd == "T" || data.allowReportWpd == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWca',
                "caption":            lang.APPLY_TO_WCA,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportWca == "T" || data.allowReportWca == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWd',
                "caption":            lang.APPLY_TO_WD,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportWd == "T" || data.allowReportWd == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWa',
                "caption":            lang.APPLY_TO_WA,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportWa == "T" || data.allowReportWa == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWcl',
                "caption":            lang.APPLY_TO_WCL,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportWcl == "T" || data.allowReportWcl == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportCls',
                "caption":            lang.APPLY_TO_CLS,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportCls == "T" || data.allowReportCls == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportVd',
                "caption":            lang.APPLY_TO_VD,
                "allowEditing":       false,
                "cssClass":           'readonly',
                "dataType":           'boolean',
                "calculateCellValue": (data) => {
                    let cellvalue = (data.allowReportVd == "T" || data.allowReportVd == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang.DATE_MODIFIED,
                "dataType":     "date",
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang.WHO_MODIFIED,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }
}
