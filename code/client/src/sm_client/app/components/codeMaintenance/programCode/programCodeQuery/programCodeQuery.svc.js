// LINT_TAG B8B0C98A8BCCBE0C9522949CAC4C47094EB875225B3F922F3FE8DD8222EB371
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