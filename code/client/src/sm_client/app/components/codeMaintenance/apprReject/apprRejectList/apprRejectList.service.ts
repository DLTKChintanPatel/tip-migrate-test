// LINT_TAG B6D076ECCE8E795E705A8EC01ED133EACCDED76588566B9E271C1C4684158CFA
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';

@Injectable({
    providedIn: 'root',
})
export class ApprRejectListService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang) {
        let columns : TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'apprRejectReason',
                "caption":   lang.APPROVAL_REJECTION_REASON
            },
            {
                "alignment": 'center',
                "dataField": 'apprRejectDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCa',
                "caption":            lang.APPLIES_TO_CA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCa == 'T' || data.appliesToCa == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCh',
                "caption":            lang.APPLIES_TO_CH,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCh == 'T' || data.appliesToCh == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToDm',
                "caption":            lang.APPLIES_TO_DM,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToDm == 'T' || data.appliesToDm == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToNc',
                "caption":            lang.APPLIES_TO_NC,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToNc == 'T' || data.appliesToNc == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
            }
        ];
        return columns;

    }
}

