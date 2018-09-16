// LINT_TAG D1497BCED17FD7FDBAE22D118172629C688EE635B794C3696A09AAC8E4720401
'use strict';

class causeCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new causeCodeQueryService( dataService );
    }
}

causeCodeQueryService.factory.$inject = [ 'dataService' ];
export default causeCodeQueryService;