// LINT_TAG 50F73F24FBF62B7589AF0120A98847814E3321776384423C52CF2460F14AB0
'use strict';

class NcTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getNcTypeList () {
        let userData = this.dataService.getUser().getUserData();
        let request = {
            "businessUnit": userData.businessUnit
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
        return new NcTypeListService( dataService );
    }
}

NcTypeListService.factory.$inject = [ 'dataService' ];
export default NcTypeListService;

