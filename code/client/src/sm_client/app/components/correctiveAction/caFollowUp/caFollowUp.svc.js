'use strict';

class caFollowUpService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveCaRecord ( caRecord ) {
        return this.dataService.saveCaIdentification( caRecord ).then( result => result.data );
    }

    getMemoText ( request ) {
        return this.dataService.getMemo( request ).then( result => result.data );
    }

    getStandardText ( request ) {
        return this.dataService.getStandardText( request ).then( result => result.data );
    }

    getStandardTextGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "caption":   lang.STANDARD_TEXT_CODE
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
        return new caFollowUpService( dataService );
    }
}

caFollowUpService.factory.$inject = [ 'dataService' ];
export default caFollowUpService;
