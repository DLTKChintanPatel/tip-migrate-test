// LINT_TAG 44444EF8ECD5CA9A0617978A6B646EC8226D264D937D621BB79282BB711F9157
'use strict';

class CmVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'Cmnumber',
                "caption":   lang.CM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'CmType',
                "caption":   lang.CM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'CmStatus',
                "caption":   lang.CM_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'CmPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'CmPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'CmSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'CmWhoResp',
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
        return new CmVoidListService( dataService );
    }
}

CmVoidListService.factory.$inject = [ 'dataService' ];
export default CmVoidListService;
