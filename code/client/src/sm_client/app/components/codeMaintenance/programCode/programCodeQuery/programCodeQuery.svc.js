// LINT_TAG 468CDCA5F1BF95E60388A163CD60CB1925DA1C0B5A266E44C9A6A1F9048AF526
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