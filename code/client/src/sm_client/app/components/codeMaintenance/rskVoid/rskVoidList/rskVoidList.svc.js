// LINT_TAG DB040AE1C2735D358F55AA56660186B0DCB44C7F582731178ACD0C9C619D07EC
'use strict';

class RSKVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'rsknumber',
                "caption":   lang.RSK_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rskType',
                "caption":   lang.RSK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'rskStatus',
                "caption":   lang.RSK_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'rskPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rskPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'rskSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'rskWhoResp',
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
            }
        ];

        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RSKVoidListService( dataService );
    }
}

RSKVoidListService.factory.$inject = [ 'dataService' ];
export default RSKVoidListService;
