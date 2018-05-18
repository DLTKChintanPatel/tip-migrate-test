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
