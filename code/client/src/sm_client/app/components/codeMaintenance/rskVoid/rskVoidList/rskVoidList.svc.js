// LINT_TAG AE04C6CAAF431756C1B9D193B2B5E712A260D5272324823FE134B543E83BD389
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
                "dataType":  'date'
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
