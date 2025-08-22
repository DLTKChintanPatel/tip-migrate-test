// LINT_TAG FCD26C4277EA46429F9F9905DCDBE8FE149DE3BF11695ECB677AD5CD2F4DA240
'use strict';
import { Injectable } from '@angular/core';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import {map} from "rxjs/operators";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {CaProcessReportRequestDTO} from "src/sm_client/app/common/dataservice/dto/caProcessReportRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class CaProcessReportTypeListService {

    constructor(private angularDataService: AngularDataService) {
    }

    getCaProcessReportList(params: CaProcessReportRequestDTO) {
        return this.angularDataService.getCaProcessReportList(params).pipe(
            map(response => response.body)
        );
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'caProcessReportTypeListGrid1',
                alignment: 'center',
                dataField: 'caRptType',
                caption:    lang['REPORT_SETUP_TYPE']
            },
            {
				"id":	'caProcessReportTypeListGrid2',
                alignment: 'center',
                dataField: 'caRptTypeOrder',
                caption:    lang['REPORT_SETUP_ORDER']
            },
            {
				"id":	'caProcessReportTypeListGrid3',
                alignment: 'center',
                dataField: 'showReportTitle',
                caption:    lang['SHOW_REPORT_TITLE_APP']
            },
            {
				"id":	'caProcessReportTypeListGrid4',
                alignment: 'center',
                dataField: 'reportTitle',
                caption:    lang['SHOW_REPORT_TITLE']
            },
            {
				"id":	'caProcessReportTypeListGrid5',
                alignment: 'center',
                dataField: 'caRptIntExt',
                caption:    lang['REPORT_OPTION']
            },
            {
				"id":	'caProcessReportTypeListGrid6',
                alignment: 'center',
                dataField: 'showAttention',
                caption:    lang['SHOW_ATTENTION_LINE']
            },
            {
				"id":	'caProcessReportTypeListGrid7',
                alignment: 'center',
                dataField: 'attention',
                caption:    lang['ATTENTION_LINE']
            },
            {
				"id":	'caProcessReportTypeListGrid8',
                alignment: 'center',
                dataField: 'showIntroMtsn',
                caption:    lang['SHOW_INTRODUCTION_APP']
            },
            {
				"id":	'caProcessReportTypeListGrid9',
                alignment: 'center',
                dataField: 'dfltLinesHeader',
                caption:    lang['LINES_AFTER_TITLE']
            },
            {
				"id":	'caProcessReportTypeListGrid10',
                alignment: 'center',
                dataField: 'dfltLinesBody',
                caption:    lang['LINES_AFTER_BODY']
            },
            {
				"id":	'caProcessReportTypeListGrid11',
                alignment: 'center',
                dataField: 'dfltLinesFooter',
                caption:    lang['LINES_AFTER_CLOSE']
            },
            {
				"id":	'caProcessReportTypeListGrid12',
                alignment: 'center',
                dataField: 'showDiscrepancy',
                caption:    lang['SHOW_DISCREPANCY']
            },
            {
				"id":	'caProcessReportTypeListGrid13',
                alignment: 'center',
                dataField: 'showCauseCa',
                caption:    lang['SHOW_CAUSE']
            },
            {
				"id":	'caProcessReportTypeListGrid14',
                alignment: 'center',
                dataField: 'showApprovals',
                caption:    lang['SHOW_APPROVALS']
            },
            {
				"id":	'caProcessReportTypeListGrid15',
                alignment: 'center',
                dataField: 'showFollowup',
                caption:    lang['SHOW_FOLLOW_UP']
            },
            {
				"id":	'caProcessReportTypeListGrid16',
                alignment: 'center',
                dataField: 'showClosure',
                caption:    lang['SHOW_CLOSURE']
            },
            {
				"id":	'caProcessReportTypeListGrid17',
                alignment: 'center',
                dataField: 'showActionHist',
                caption:    lang['SHOW_ACTION_HISTORY']
            },
            {
				"id":	'caProcessReportTypeListGrid18',
                alignment: 'center',
                dataField: 'showPartCost',
                caption:    lang['SHOW_PART_COST']
            },
            {
				"id":	'caProcessReportTypeListGrid19',
                alignment: 'center',
                dataField: 'showCloseMtsn',
                caption:    lang['SHOW_CLOSING']
            },
            {
				"id":	'caProcessReportTypeListGrid20',
                alignment: 'center',
                dataField: 'showAuthor',
                caption:    lang['SHOW_AUTHOR_APP']
            },
            {
				"id":	'caProcessReportTypeListGrid21',
                alignment: 'center',
                dataField: 'author',
                caption:    lang['AUTHOR']
            },
            {
				"id":	'caProcessReportTypeListGrid22',
                alignment: 'center',
                dataField: 'showAuthTile',
                caption:    lang['SHOW_AUTHORS_TITLE_APP']
            },
            {
				"id":	'caProcessReportTypeListGrid23',
                alignment: 'center',
                dataField: 'authTitle',
                caption:    lang['SHOW_AUTHORS_TITLE']
            },
            {
				"id":	'caProcessReportTypeListGrid24',
                alignment: 'center',
                dataField: 'businessUnit',
                caption:    lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
}

