// LINT_TAG 324E8D6D1F3419E38B3A15457208783E9BA3C3FC883B3F8C02BE3D7A4A17DE79
'use strict';

class NonconformanceService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getNcTypeList ( modLinkFrom, typeSrClass ) {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom,
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.dataService.getNcTypeList( request ).then( result => result.data );
    }

    reverseNc ( params ) {
        return this.dataService.reverseNc( params ).then( result => result.data );
    }

    getNcTypeListGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'typeCode',
                "caption":   lang.NC_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.NC_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeSrClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NonconformanceService( dataService );
    }
}

NonconformanceService.factory.$inject = [ 'dataService' ];
export default NonconformanceService;
