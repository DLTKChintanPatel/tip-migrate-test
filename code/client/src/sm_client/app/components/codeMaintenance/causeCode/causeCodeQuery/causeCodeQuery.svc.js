// LINT_TAG C2FA6580D0954A7D13A847890520BA358187A23BDFA39B4F1A820C3AEE7F988E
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