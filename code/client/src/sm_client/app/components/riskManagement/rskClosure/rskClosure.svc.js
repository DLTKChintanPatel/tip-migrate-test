// LINT_TAG 5E3DB79AE9334DC4FBD580BF43279B3B9F9D87AF1DC4C0314B84F5AFC1FDCF07
'use strict';
import $log from 'hlog';

class caClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveCaRecord ( caRecord ) {
        return this.dataService.saveCaIdentification( caRecord ).then( result => result.data );
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaClosure(request) {
        return this.dataService.saveCaClosure(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caClosureService(dataService);
    }
}

caClosureService.factory.$inject = [ 'dataService' ];
export default caClosureService;
