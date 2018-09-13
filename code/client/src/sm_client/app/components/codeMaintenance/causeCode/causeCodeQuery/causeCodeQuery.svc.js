// LINT_TAG 2B809FB09D62E3B3477230039E3FD7D97643AD0A1608F2C0CADFDF4D5D2BAB4B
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