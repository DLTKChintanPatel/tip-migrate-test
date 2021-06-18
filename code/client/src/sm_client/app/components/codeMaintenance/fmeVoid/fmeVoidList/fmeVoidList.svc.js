// LINT_TAG 3B7D43A5F2B5BDF3BA6444E681A7733CFC7F6B83AAE35896E084440D78FC0B47
'use strict';

class FMEVoidListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'fmenumber',
                "caption":   lang.FME_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeType',
                "caption":   lang.FME_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'fmeStatus',
                "caption":   lang.FME_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'fmePn',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmePo',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'fmeSummary',
                "caption":   lang.SUMMARY
            },
            {
                "alignment": 'center',
                "dataField": 'fmeWhoResp',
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
        return new FMEVoidListService( dataService );
    }
}

FMEVoidListService.factory.$inject = [ 'dataService' ];
export default FMEVoidListService;
