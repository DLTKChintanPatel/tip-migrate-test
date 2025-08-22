// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class NcProcessReportTypeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getNcProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getNcProcessReportTypeList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'ncProcessReportTypeListGrid1',
                "alignment": 'center',
                "dataField": 'ncRptType',
                "caption":   lang['REPORT_SETUP_TYPE']
            },
            {
				"id":	'ncProcessReportTypeListGrid2',
                "alignment": 'center',
                "dataField": 'ncRptTypeOrder',
                "caption":   lang['REPORT_SETUP_ORDER']
            },
            {
				"id":	'ncProcessReportTypeListGrid3',
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'ncProcessReportTypeListGrid4',
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang['SHOW_REPORT_TITLE']
            },
            {
				"id":	'ncProcessReportTypeListGrid5',
                "alignment": 'center',
                "dataField": 'ncRptIntExt',
                "caption":   lang['REPORT_OPTION']
            },
            {
				"id":	'ncProcessReportTypeListGrid6',
                "alignment": 'center',
                "dataField": 'showAttention',
                "caption":   lang['SHOW_ATTENTION_LINE']
            },
            {
				"id":	'ncProcessReportTypeListGrid7',
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang['ATTENTION_LINE']
            },
            {
				"id":	'ncProcessReportTypeListGrid8',
                "alignment": 'center',
                "dataField": 'showIntroMtsn',
                "caption":   lang['SHOW_INTRODUCTION_APP']
            },
            {
				"id":	'ncProcessReportTypeListGrid9',
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang['BLANK_LINES_IN_HEADER']
            },
            {
				"id":	'ncProcessReportTypeListGrid10',
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang['BLANK_LINES_IN_BODY']
            },
            {
				"id":	'ncProcessReportTypeListGrid11',
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang['BLANK_LINES_IN_FOOTER']
            },
            {
				"id":	'ncProcessReportTypeListGrid12',
                "alignment": 'center',
                "dataField": 'showCreatePre',
                "caption":   lang['SHOW_CREATE_PRE']
            },
            {
				"id":	'ncProcessReportTypeListGrid13',
                "alignment": 'center',
                "dataField": 'showCauseCa',
                "caption":   lang['SHOW_CAUSE']
            },
            {
				"id":	'ncProcessReportTypeListGrid14',
                "alignment": 'center',
                "dataField": 'showDisposition',
                "caption":   lang['SHOW_DISPOSITION']
            },
            {
				"id":	'ncProcessReportTypeListGrid15',
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang['SHOW_APPROVALS']
            },
            {
				"id":	'ncProcessReportTypeListGrid16',
                "alignment": 'center',
                "dataField": 'showClosure',
                "caption":   lang['SHOW_CLOSURE']
            },
            {
				"id":	'ncProcessReportTypeListGrid17',
                "alignment": 'center',
                "dataField": 'showActionHist',
                "caption":   lang['SHOW_ACTION_HISTORY']
            },
            {
				"id":	'ncProcessReportTypeListGrid18',
                "alignment": 'center',
                "dataField": 'showPartCost',
                "caption":   lang['SHOW_PART_COST']
            },
            {
				"id":	'ncProcessReportTypeListGrid19',
                "alignment": 'center',
                "dataField": 'showCloseMtsn',
                "caption":   lang['SHOW_CLOSING']
            },
            {
				"id":	'ncProcessReportTypeListGrid20',
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang['SHOW_AUTHOR_APP']
            },
            {
				"id":	'ncProcessReportTypeListGrid21',
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang['AUTHOR']
            },
            {
				"id":	'ncProcessReportTypeListGrid22',
                "alignment": 'center',
                "dataField": 'showAuthTile',
                "caption":   lang['SHOW_AUTHORS_TITLE_APP']
            },
            {
				"id":	'ncProcessReportTypeListGrid23',
                "alignment": 'center',
                "dataField": 'authTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE']
            },
            {
				"id":	'ncProcessReportTypeListGrid24',
                "alignment":          'center',
                "dataField":          'allowReportNew',
                "caption":            lang['NEW'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportNew == 'T' || data.allowReportNew == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWca',
                "caption":            lang['WCA_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWca == 'T' || data.allowReportWca == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWcl',
                "caption":            lang['WCL_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWcl == 'T' || data.allowReportWcl == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportSpr',
                "caption":            lang['SPR_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportSpr == 'T' || data.allowReportSpr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWd',
                "caption":            lang['WD_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWd == 'T' || data.allowReportWd == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportCls',
                "caption":            lang['CLS_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportCls == 'T' || data.allowReportCls == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWpd',
                "caption":            lang['WPD_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWpd == 'T' || data.allowReportWpd == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportWa',
                "caption":            lang['WA_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportWa == 'T' || data.allowReportWa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'allowReportVd',
                "caption":            lang['VD_APP'],
                "calculateCellValue": function (data) {
                    let cellvalue = (data.allowReportVd == 'T' || data.allowReportVd == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'defaultPopupCheckbox',
                "caption":   lang['DEFAULT_THE_INCLUDE_POP_UP_INFORMATION'],
                "width":     240
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}

