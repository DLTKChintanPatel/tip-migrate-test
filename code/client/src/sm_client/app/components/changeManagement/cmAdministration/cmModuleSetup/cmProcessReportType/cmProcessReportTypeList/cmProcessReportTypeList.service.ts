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

export class CmProcessReportTypeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getCmProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getCmProcessReportList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'cmProcessReportTypeListGrid1',
                "alignment": 'center',
                "dataField": 'cmRptType',
                "caption":   lang['REPORT_SETUP_TYPE']
            },
            {
				"id":	'cmProcessReportTypeListGrid2',
                "alignment": 'center',
                "dataField": 'cmRptTypeOrder',
                "caption":   lang['REPORT_SETUP_ORDER']
            },
            {
				"id":	'cmProcessReportTypeListGrid3',
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'cmProcessReportTypeListGrid4',
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang['SHOW_REPORT_TITLE']
            },
            {
				"id":	'cmProcessReportTypeListGrid5',
                "alignment": 'center',
                "dataField": 'showAttention',
                "caption":   lang['SHOW_ATTENTION_LINE']
            },
            {
				"id":	'cmProcessReportTypeListGrid6',
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang['ATTENTION_LINE']
            },
            {
				"id":	'cmProcessReportTypeListGrid7',
                "alignment": 'center',
                "dataField": 'showIntroMtsn',
                "caption":   lang['SHOW_INTRODUCTION_APP']
            },
            {
				"id":	'cmProcessReportTypeListGrid8',
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang['LINES_AFTER_TITLE']
            },
            {
				"id":	'cmProcessReportTypeListGrid9',
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang['LINES_AFTER_BODY']
            },
            {
				"id":	'cmProcessReportTypeListGrid10',
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang['LINES_AFTER_CLOSE']
            },
            {
				"id":	'cmProcessReportTypeListGrid11',
                "alignment": 'center',
                "dataField": 'showProcessing',
                "caption":   lang['SHOW_PROCESSING']
            },
            {
				"id":	'cmProcessReportTypeListGrid12',
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang['SHOW_APPROVALS']
            },
            {
				"id":	'cmProcessReportTypeListGrid13',
                "alignment": 'center',
                "dataField": 'showClosure',
                "caption":   lang['SHOW_CLOSURE']
            },
            {
				"id":	'cmProcessReportTypeListGrid14',
                "alignment": 'center',
                "dataField": 'showActionHist',
                "caption":   lang['SHOW_ACTION_HISTORY']
            },
            {
				"id":	'cmProcessReportTypeListGrid15',
                "alignment": 'center',
                "dataField": 'showCloseMtsn',
                "caption":   lang['SHOW_CLOSING']
            },
            {
				"id":	'cmProcessReportTypeListGrid16',
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang['SHOW_AUTHOR_APP']
            },
            {
				"id":	'cmProcessReportTypeListGrid17',
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang['AUTHOR']
            },
            {
				"id":	'cmProcessReportTypeListGrid18',
                "alignment": 'center',
                "dataField": 'showAuthTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE_APP']
            },
            {
				"id":	'cmProcessReportTypeListGrid19',
                "alignment": 'center',
                "dataField": 'authTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE']
            },
            {
				"id":	'cmProcessReportTypeListGrid20',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}

