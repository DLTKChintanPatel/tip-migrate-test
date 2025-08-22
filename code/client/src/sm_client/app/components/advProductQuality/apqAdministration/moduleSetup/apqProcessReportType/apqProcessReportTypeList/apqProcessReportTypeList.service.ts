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

export class ApqProcessReportTypeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getApqProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getApqProcessReportList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'apqProcessReportTypeListGrid1',
                "alignment": 'center',
                "dataField": 'apqRptType',
                "caption":   lang['REPORT_SETUP_TYPE']
            },
            {
				"id":	'apqProcessReportTypeListGrid2',
                "alignment": 'center',
                "dataField": 'apqRptTypeOrder',
                "caption":   lang['REPORT_SETUP_ORDER']
            },
            {
				"id":	'apqProcessReportTypeListGrid3',
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'apqProcessReportTypeListGrid4',
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang['SHOW_REPORT_TITLE']
            },
            {
				"id":	'apqProcessReportTypeListGrid5',
                "alignment": 'center',
                "dataField": 'showAttention',
                "caption":   lang['SHOW_ATTENTION_LINE']
            },
            {
				"id":	'apqProcessReportTypeListGrid6',
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang['ATTENTION_LINE']
            },
            {
				"id":	'apqProcessReportTypeListGrid7',
                "alignment": 'center',
                "dataField": 'showIntroMtsn',
                "caption":   lang['SHOW_INTRODUCTION_APP']
            },
            {
				"id":	'apqProcessReportTypeListGrid8',
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang['LINES_AFTER_TITLE']
            },
            {
				"id":	'apqProcessReportTypeListGrid9',
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang['LINES_AFTER_BODY']
            },
            {
				"id":	'apqProcessReportTypeListGrid10',
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang['LINES_AFTER_CLOSE']
            },
            {
				"id":	'apqProcessReportTypeListGrid11',
                "alignment": 'center',
                "dataField": 'showProcessing',
                "caption":   lang['SHOW_PROCESSING']
            },
            {
				"id":	'apqProcessReportTypeListGrid12',
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang['SHOW_APPROVALS']
            },
            {
				"id":	'apqProcessReportTypeListGrid13',
                "alignment": 'center',
                "dataField": 'showClosure',
                "caption":   lang['SHOW_CLOSURE']
            },
            {
				"id":	'apqProcessReportTypeListGrid14',
                "alignment": 'center',
                "dataField": 'showActionHist',
                "caption":   lang['SHOW_ACTION_HISTORY']
            },
            {
				"id":	'apqProcessReportTypeListGrid15',
                "alignment": 'center',
                "dataField": 'showCloseMtsn',
                "caption":   lang['SHOW_CLOSING']
            },
            {
				"id":	'apqProcessReportTypeListGrid16',
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang['SHOW_AUTHOR_APP']
            },
            {
				"id":	'apqProcessReportTypeListGrid17',
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang['AUTHOR']
            },
            {
				"id":	'apqProcessReportTypeListGrid18',
                "alignment": 'center',
                "dataField": 'showAuthTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE_APP']
            },
            {
				"id":	'apqProcessReportTypeListGrid19',
                "alignment": 'center',
                "dataField": 'authTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE']
            },
            {
				"id":	'apqProcessReportTypeListGrid20',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}

