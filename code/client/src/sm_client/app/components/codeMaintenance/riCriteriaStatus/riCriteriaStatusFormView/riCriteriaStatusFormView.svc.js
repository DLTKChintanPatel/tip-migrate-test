// LINT_TAG F021F9E3DCC1418EEC620A466938740A5D16BA7167DD18B6479E6ABD29801FD3
'use strict';

class RiCriteriaStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiCriteriaStatusFormViewService( dataService );
    }
}

RiCriteriaStatusFormViewService.factory.$inject = [ 'dataService' ];
export default RiCriteriaStatusFormViewService;
