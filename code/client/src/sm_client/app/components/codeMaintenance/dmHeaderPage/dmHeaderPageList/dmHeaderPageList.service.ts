// LINT_TAG 15FA4E478DFE61F94A3D04E40FC5C1B46D90AD0F6E5201E838A45F11DC5FB1D3
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { DmProcessReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmProcessReportRequestDTO.model';

@Injectable({
    providedIn: 'root',
})

export class DmHeaderPageListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
      this.angularDataService = angularDataService;
    }

    getDmProcessReportList(params: DmProcessReportRequestDTO) {
        return this.angularDataService.getDmProcessReportList(params).pipe(
            map(response => response.body)
        );
    }

    getDmHeaderPageListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
				"id":	'dmHeaderPageListGrid1',
                "alignment": 'center',
                "dataField": 'rptHeader',
                "cssClass": 'uppercase',
                "caption":   lang["REPORT_SETUP_TYPE"]
            },
            {
				"id":	'dmHeaderPageListGrid2',
                "alignment": 'center',
                "dataField": 'rptOrder',
                "caption":   lang["REPORT_SETUP_ORDER"]
            },
            {
				"id":	'dmHeaderPageListGrid3',
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang["SHOW_REPORT_TITLE"]
            },
            {
				"id":	'dmHeaderPageListGrid4',
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang["REPORT_TITLE"]
            },
            {
				"id":	'dmHeaderPageListGrid5',
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang["BLANK_LINE_IN_HEADER"]
            },
            {
				"id":	'dmHeaderPageListGrid6',
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang["BLANK_LINE_IN_BODY"]
            },
            {
				"id":	'dmHeaderPageListGrid7',
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang["BLANK_LINE_IN_FOOTER"]
            },
            {
				"id":	'dmHeaderPageListGrid8',
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang["SHOW_APPROVALS"]
            },
            {
				"id":	'dmHeaderPageListGrid9',
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang["SHOW_AUTHOR"]
            },
            {
				"id":	'dmHeaderPageListGrid10',
                "alignment": 'center',
                "dataField": 'showOwner',
                "caption":   lang["SHOW_OWNER"]
            },
            {
				"id":	'dmHeaderPageListGrid11',
                "alignment": 'center',
                "dataField": 'showProject',
                "caption":   lang["SHOW_PROJECT"]
            },
            {
				"id":	'dmHeaderPageListGrid12',
                "alignment": 'center',
                "dataField": 'showDateReleased',
                "caption":   lang["SHOW_DATE_RELEASED"]
            },
            {
				"id":	'dmHeaderPageListGrid13',
                "alignment": 'center',
                "dataField": 'showTitle',
                "caption":   lang["SHOW_DOCUMENT_TITLE"]
            },
            {
				"id":	'dmHeaderPageListGrid14',
                "alignment": 'center',
                "dataField": 'showType',
                "caption":   lang["SHOW_DOCUMENT_TYPE"]
            },
            {
				"id":	'dmHeaderPageListGrid15',
                "alignment": 'center',
                "dataField": 'showRevision',
                "caption":   lang["SHOW_DOCUMENT_REVISION"]
            },
            {
				"id":	'dmHeaderPageListGrid16',
                "alignment": 'center',
                "dataField": 'showCategory',
                "caption":   lang["SHOW_DOCUMENT_CATEGORY"]
            },
            {
				"id":	'dmHeaderPageListGrid17',
                "alignment": 'center',
                "dataField": 'showDepartment',
                "caption":   lang["SHOW_DEPARTMENT"]
            },
            {
				"id":	'dmHeaderPageListGrid18',
                "alignment": 'center',
                "dataField": 'showChkoutinDetails',
                "caption":   lang["SHOW_CHECK_OUTIN_DETAILS"]
            },
            {
				"id":	'dmHeaderPageListGrid19',
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
				"id":	'dmHeaderPageListGrid20',
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
				"id":	'dmHeaderPageListGrid21',
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date'
            }
        ];
        return columns;
    }
}
