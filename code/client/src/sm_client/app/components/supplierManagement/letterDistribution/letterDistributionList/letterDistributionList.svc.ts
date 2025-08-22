// LINT_TAG C29F4CF6649313F111BB093CB5901730A25A1A7F3CF2B1D6697E0969B7CFBA37
'use strict';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root',
})
export class LetterDistributionListService {
    constructor(private angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'distributionName',
                "caption":   lang['DISTRIBUTION_NAME']
            },
            {
                "alignment": 'center',
                "dataField": 'distributionDesc',
                "caption":   lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'year',
                "caption":   lang['RATING_MONTH_YEAR']
            },
            {
                "alignment": 'center',
                "dataField": 'month',
                "caption":   lang['RATING_MONTH_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'LIMIT_RATING_PERIOD_TO',
                "caption":   lang['LIMIT_RATING_PERIOD_TO']
            },
            {
                "alignment": 'center',
                "dataField": 'includeMonth',
                "caption":   lang['INCLUDE_MONTHS_NO_SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang['SUPPLIER']
            },
            {
                "alignment": 'center',
                "dataField": 'supplierType',
                "caption":   lang['SUPPLIER_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'printGroup',
                "caption":   lang['PRINT_GROUP']
            },
            {
                "alignment": 'center',
                "dataField": 'mrpStatus',
                "caption":   lang['MRP_STATUS']
            },
            {
                "alignment": 'center',
                "dataField": 'srCategory',
                "caption":   lang['SR_CATEGORY']
            },
            {
                "alignment": 'center',
                "dataField": 'qualOneMonth',
                "caption":   lang['QUALITY'] + ' ' + lang['ONE_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'qualThreeMonth',
                "caption":   lang['QUALITY'] + ' ' + lang['THREE_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'qualSixMonth',
                "caption":   lang['QUALITY'] + ' ' + lang['SIX_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'delOneMonth',
                "caption":   lang['DELIVERY'] + ' ' + lang['ONE_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'delThreeMonth',
                "caption":   lang['DELIVERY'] + ' ' + lang['THREE_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'delSixMonth',
                "caption":   lang['DELIVERY'] + ' ' + lang['SIX_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'overallOneMonth',
                "caption":   lang['OVERALL'] + ' ' + lang['ONE_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'overallThreeMonth',
                "caption":   lang['OVERALL'] + ' ' + lang['THREE_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'overallSixMonth',
                "caption":   lang['OVERALL'] + ' ' + lang['SIX_MONTH']
            },
            {
                "alignment": 'center',
                "dataField": 'useSupplier',
                "caption":   lang['USE_SUPPLIER_REPORT_SETUP']
            },
            {
                "alignment": 'center',
                "dataField": 'setupType',
                "caption":   lang['LETTER_SETUP_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'reportOption',
                "caption":   lang['REPORT_OPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'automateDistribution',
                "caption":   lang['AUTOMATE_DISTRIBUTION']
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            },
        ];
        return columns;
    }
}
