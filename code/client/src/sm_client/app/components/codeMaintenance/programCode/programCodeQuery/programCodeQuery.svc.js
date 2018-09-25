// LINT_TAG 78FE5B6FD0E7ED7EB8851A712D5DDFD3BBCA8CDA858C5DD68E4E8E4E9BBF3651
'use strict';

class programCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeQueryService( dataService );
    }
}

programCodeQueryService.factory.$inject = [ 'dataService' ];
export default programCodeQueryService;