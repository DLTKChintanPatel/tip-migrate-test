// LINT_TAG 15FA4E478DFE61F94A3D04E40FC5C1B46D90AD0F6E5201E838A45F11DC5FB1D3
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipGridColumn } from '../../../tipBasicComponents/grid/grid.types';
import { map } from 'rxjs/operators';
import { DmProcessReportRequestDTO } from '../../../../common/dataservice/dto/dmProcessReportRequestDTO.model';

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
                "alignment": 'center',
                "dataField": 'rptHeader',
                "cssClass": 'uppercase',
                "caption":   lang["REPORT_SETUP_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'rptOrder',
                "caption":   lang["REPORT_SETUP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'showReportTitle',
                "caption":   lang["SHOW_REPORT_TITLE"]
            },
            {
                "alignment": 'center',
                "dataField": 'reportTitle',
                "caption":   lang["REPORT_TITLE"]
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesHeader',
                "caption":   lang["BLANK_LINE_IN_HEADER"]
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesBody',
                "caption":   lang["BLANK_LINE_IN_BODY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dfltLinesFooter',
                "caption":   lang["BLANK_LINE_IN_FOOTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'showApprovals',
                "caption":   lang["SHOW_APPROVALS"]
            },
            {
                "alignment": 'center',
                "dataField": 'showAuthor',
                "caption":   lang["SHOW_AUTHOR"]
            },
            {
                "alignment": 'center',
                "dataField": 'showOwner',
                "caption":   lang["SHOW_OWNER"]
            },
            {
                "alignment": 'center',
                "dataField": 'showProject',
                "caption":   lang["SHOW_PROJECT"]
            },
            {
                "alignment": 'center',
                "dataField": 'showDateReleased',
                "caption":   lang["SHOW_DATE_RELEASED"]
            },
            {
                "alignment": 'center',
                "dataField": 'showTitle',
                "caption":   lang["SHOW_DOCUMENT_TITLE"]
            },
            {
                "alignment": 'center',
                "dataField": 'showType',
                "caption":   lang["SHOW_DOCUMENT_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'showRevision',
                "caption":   lang["SHOW_DOCUMENT_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'showCategory',
                "caption":   lang["SHOW_DOCUMENT_CATEGORY"]
            },
            {
                "alignment": 'center',
                "dataField": 'showDepartment',
                "caption":   lang["SHOW_DEPARTMENT"]
            },
            {
                "alignment": 'center',
                "dataField": 'showChkoutinDetails',
                "caption":   lang["SHOW_CHECK_OUTIN_DETAILS"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateRevised',
                "caption":   lang["DATE_REVISED"],
                "dataType":  'date'
            }
        ];
        return columns;
    }
}
