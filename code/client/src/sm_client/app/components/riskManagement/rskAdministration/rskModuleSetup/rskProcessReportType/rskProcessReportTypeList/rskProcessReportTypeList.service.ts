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

export class RskProcessReportTypeListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getRskProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getRskProcessReportList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'rskProcessReportTypeListGrid1',
                "alignment": 'center',
                "dataField": 'rskRptType',
                "caption":   lang['REPORT_SETUP_TYPE']
            },
            {
				"id":	'rskProcessReportTypeListGrid2',
                "alignment": 'center',
                "dataField": 'rskRptTypeOrder',
                "caption":   lang['REPORT_SETUP_ORDER']
            },
            {
				"id":	'rskProcessReportTypeListGrid3',
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'rskProcessReportTypeListGrid4',
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang['SHOW_REPORT_TITLE']
            },
            {
				"id":	'rskProcessReportTypeListGrid5',
                "alignment": 'center',
                "dataField": 'showAttention',
                "caption":   lang['SHOW_ATTENTION_LINE']
            },
            {
				"id":	'rskProcessReportTypeListGrid6',
                "alignment": 'center',
                "dataField": 'attention',
                "caption":   lang['ATTENTION_LINE']
            },
            {
				"id":	'rskProcessReportTypeListGrid7',
                "alignment": 'center',
                "dataField": 'showIntroMtsn',
                "caption":   lang['SHOW_INTRODUCTION_APP']
            },
            {
				"id":	'rskProcessReportTypeListGrid8',
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang['LINES_AFTER_TITLE']
            },
            {
				"id":	'rskProcessReportTypeListGrid9',
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang['LINES_AFTER_BODY']
            },
            {
				"id":	'rskProcessReportTypeListGrid10',
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang['LINES_AFTER_CLOSE']
            },
            {
				"id":	'rskProcessReportTypeListGrid11',
                "alignment": 'center',
                "dataField": 'showProcessing',
                "caption":   lang['SHOW_PROCESSING']
            },
            {
				"id":	'rskProcessReportTypeListGrid12',
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang['SHOW_APPROVALS']
            },
            {
				"id":	'rskProcessReportTypeListGrid13',
                "alignment": 'center',
                "dataField": 'showClosure',
                "caption":   lang['SHOW_CLOSURE']
            },
            {
				"id":	'rskProcessReportTypeListGrid14',
                "alignment": 'center',
                "dataField": 'showActionHist',
                "caption":   lang['SHOW_ACTION_HISTORY']
            },
            {
				"id":	'rskProcessReportTypeListGrid15',
                "alignment": 'center',
                "dataField": 'showCloseMtsn',
                "caption":   lang['SHOW_CLOSING']
            },
            {
				"id":	'rskProcessReportTypeListGrid16',
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang['SHOW_AUTHOR_APP']
            },
            {
				"id":	'rskProcessReportTypeListGrid17',
                "alignment": 'center',
                "dataField": 'author',
                "caption":   lang['AUTHOR']
            },
            {
				"id":	'rskProcessReportTypeListGrid18',
                "alignment": 'center',
                "dataField": 'showAuthTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE_APP']
            },
            {
				"id":	'rskProcessReportTypeListGrid19',
                "alignment": 'center',
                "dataField": 'authTitle',
                "caption":   lang['SHOW_AUTHORS_TITLE']
            },
            {
				"id":	'rskProcessReportTypeListGrid20',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}

