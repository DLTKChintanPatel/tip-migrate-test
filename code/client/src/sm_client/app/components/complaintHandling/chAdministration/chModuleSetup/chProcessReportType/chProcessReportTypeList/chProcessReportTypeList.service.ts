// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {ChProcessReportListRequestDTO} from "src/sm_client/app/common/dataservice/dto/chProcessReportListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ChProcessReportTypeListService {

    constructor(private angularDataService: AngularDataService) {
    }

    getChProcessReportList(params: ChProcessReportListRequestDTO) {
        return this.angularDataService.getChProcessReportList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'chProcessReportTypeListGrid1',
                alignment: 'center',
                dataField: 'chRptType',
                caption: lang['REPORT_SETUP_TYPE']
            },
            {
				"id":	'chProcessReportTypeListGrid2',
                alignment: 'center',
                dataField: 'chRptTypeOrder',
                caption: lang['REPORT_SETUP_ORDER']
            },
            {
				"id":	'chProcessReportTypeListGrid3',
                alignment: 'center',
                dataField: 'showReportTitle',
                caption: lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'chProcessReportTypeListGrid4',
                alignment: 'center',
                dataField: 'reportTitle',
                caption: lang['REPORT_TITLE']
            },
            {
				"id":	'chProcessReportTypeListGrid5',
                alignment: 'center',
                dataField: 'chRptIntExt',
                caption: lang['REPORT_OPTION']
            },
            {
				"id":	'chProcessReportTypeListGrid6',
                alignment: 'center',
                dataField: 'showAttention',
                caption: lang['SHOW_ATTENTION_LINE']
            },
            {
				"id":	'chProcessReportTypeListGrid7',
                alignment: 'center',
                dataField: 'attention',
                caption: lang['ATTENTION_LINE']
            },
            {
				"id":	'chProcessReportTypeListGrid8',
                alignment: 'center',
                dataField: 'showIntroduction',
                caption: lang['SHOW_INTRODUCTION_APP']
            },
            {
				"id":	'chProcessReportTypeListGrid9',
                alignment: 'center',
                dataField: 'dfltLinesHeader',
                caption: lang['BLANK_LINES_IN_HEADER']
            },
            {
				"id":	'chProcessReportTypeListGrid10',
                alignment: 'center',
                dataField: 'dfltLinesBody',
                caption: lang['BLANK_LINES_IN_BODY']
            },
            {
				"id":	'chProcessReportTypeListGrid11',
                alignment: 'center',
                dataField: 'dfltLinesFooter',
                caption: lang['BLANK_LINES_IN_FOOTER']
            },
            {
				"id":	'chProcessReportTypeListGrid12',
                alignment: 'center',
                dataField: 'showIdentification',
                caption: lang['SHOW_IDENTIFICATION']
            },
            {
				"id":	'chProcessReportTypeListGrid13',
                alignment: 'center',
                dataField: 'showProduct',
                caption: lang['SHOW_PRODUCT']
            },
            {
				"id":	'chProcessReportTypeListGrid14',
                alignment: 'center',
                dataField: 'showComplaint',
                caption: lang['SHOW_COMPLAINT']
            },
            {
				"id":	'chProcessReportTypeListGrid15',
                alignment: 'center',
                dataField: 'showEvaluation',
                caption: lang['SHOW_EVALUATION']
            },
            {
				"id":	'chProcessReportTypeListGrid16',
                alignment: 'center',
                dataField: 'showCauseCa',
                caption: lang['SHOW_CAUSE']
            },
            {
				"id":	'chProcessReportTypeListGrid17',
                alignment: 'center',
                dataField: 'showApprovals',
                caption: lang['SHOW_APPROVALS']
            },
            {
				"id":	'chProcessReportTypeListGrid18',
                alignment: 'center',
                dataField: 'showClosure',
                caption: lang['SHOW_CLOSURE']
            },
            {
				"id":	'chProcessReportTypeListGrid19',
                alignment: 'center',
                dataField: 'showActionHist',
                caption: lang['SHOW_ACTION_HISTORY']
            },
            {
				"id":	'chProcessReportTypeListGrid20',
                alignment: 'center',
                dataField: 'showAuthor',
                caption: lang['SHOW_AUTHOR']
            },
            {
				"id":	'chProcessReportTypeListGrid21',
                alignment: 'center',
                dataField: 'author',
                caption: lang['AUTHOR']
            },
            {
				"id":	'chProcessReportTypeListGrid22',
                alignment: 'center',
                dataField: 'showAuthorTitle',
                caption: lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'chProcessReportTypeListGrid23',
                alignment: 'center',
                dataField: 'authorTitle',
                caption: lang['AUTHORS_TITLE']
            },
            {
				"id":	'chProcessReportTypeListGrid24',
                alignment: 'center',
                dataField: 'showClosing',
                caption: lang['SHOW_CLOSING']
            },
            {
				"id":	'chProcessReportTypeListGrid25',
                alignment: 'center',
                dataField: 'showBlankProduct',
                caption: lang['SHOW_BLANK_PRODUCT']
            },
            {
				"id":	'chProcessReportTypeListGrid26',
                alignment: 'center',
                dataField: 'showBlankComplaint',
                caption: lang['SHOW_BLANK_COMPLAINT']
            },
            {
				"id":	'chProcessReportTypeListGrid27',
                alignment: 'center',
                dataField: 'showBlankEvaluation',
                caption: lang['SHOW_BLANK_EVALUATION']
            },
            {
				"id":	'chProcessReportTypeListGrid28',
                alignment: 'center',
                dataField: 'showBlankCauseCa',
                caption: lang['SHOW_BLANK_CAUSE_CORRECTIVE_ACTION']
            },
            {
				"id":	'chProcessReportTypeListGrid29',
                alignment: 'center',
                dataField: 'showBlankClosure',
                caption: lang['SHOW_BLANK_CLOSURE']
            },
            {
				"id":	'chProcessReportTypeListGrid30',
                alignment: 'center',
                dataField: 'showBlankApproval',
                caption: lang['SHOW_BLANK_APPROVAL']
            },
            {
				"id":	'chProcessReportTypeListGrid31',
                alignment: 'center',
                dataField: 'businessUnit',
                caption: lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}

