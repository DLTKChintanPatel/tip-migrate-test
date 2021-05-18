// LINT_TAG 5E3DB79AE9334DC4FBD580BF43279B3B9F9D87AF1DC4C0314B84F5AFC1FDCF07
'use strict';
import $log from 'hlog';

class rskClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveRskRecord ( rskRecord ) {
        return this.dataService.saveRskIdentification( rskRecord ).then( result => result.data );
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveRskClosure(request) {
        return this.dataService.saveRskClosure(request).then(result => result.data);
    }

    static factory(dataService) {
        return new rskClosureService(dataService);
    }
}

rskClosureService.factory.$inject = [ 'dataService' ];
export default rskClosureService;
