// LINT_TAG 9B36A6C585B9E583052559C5542FB1C18B0664BF6EAA4E2F93AF76C0719DD75B
'use strict';

class CmVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'cmnumber',
                "caption":   lang.CM_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'cmType',
                "caption":   lang.CM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'cmStatus',
                "caption":   lang.CM_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'cmPn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'cmPo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'cmSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'cmWhoResp',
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
