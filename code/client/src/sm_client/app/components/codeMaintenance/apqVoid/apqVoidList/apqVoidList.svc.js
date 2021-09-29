// LINT_TAG 412E5FF55FB19E49D0146AC909C205D7A09BC32E9DAC2A27AE4A98AF267ABF1B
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
                "caption":   lang.BUSINESS_UNIT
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
