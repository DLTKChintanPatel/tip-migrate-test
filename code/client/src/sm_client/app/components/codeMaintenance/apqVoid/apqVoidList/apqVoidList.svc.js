// LINT_TAG 250DA56C2618E1A1CEC9701729683276F661DC5DDB1BF82F192B34D8A9821039
'use strict';

class APQVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'apqnumber',
                "caption":   lang.APQ_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqType',
                "caption":   lang.APQ_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'apqStatus',
                "caption":   lang.APQ_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'apqPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'apqSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'apqWhoResp',
                "caption":   lang.ASSIGNED_TO
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "caption":   lang.DATE_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
                "dataType":  'date'
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new APQVoidListService( dataService );
    }
}

APQVoidListService.factory.$inject = [ 'dataService' ];
export default APQVoidListService;
