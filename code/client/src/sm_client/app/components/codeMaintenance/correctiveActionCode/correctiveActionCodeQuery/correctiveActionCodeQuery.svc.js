// LINT_TAG 59C043637E642FAE0DD8F0BB0C8668A0D3781ED98F8D01512213A71A7BDF7AEF
'use strict';

class correctiveActionCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new correctiveActionCodeQueryService( dataService );
    }
}

correctiveActionCodeQueryService.factory.$inject = [ 'dataService' ];
export default correctiveActionCodeQueryService;