// LINT_TAG C02C3B9F3BF6F941CA8893D863786FE7ABC5C2FD22777200CFDC52980C321816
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

    isTaskPlansCompleted (request) {
        return this.dataService.isTaskPlansCompleted( request ).then( result => result.data );
    }

    getStandardTextList(request) {
        return this.dataService.getStandardTextList(request).then(result => result.data);
    }

    getStandardTextGridColumns ( lang ) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'messagenum',
                "dataType":  'string',
                "caption":   lang.STANDARD_TEXT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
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
