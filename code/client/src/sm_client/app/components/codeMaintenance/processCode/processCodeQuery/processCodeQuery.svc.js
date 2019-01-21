// LINT_TAG E7FCF8C29D9F9A546DDC44DD0E3985C79BC7E7F903CBEFAE2DF611870645D6BE
'use strict';

class processCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeQueryService( dataService );
    }
}

processCodeQueryService.factory.$inject = [ 'dataService' ];
export default processCodeQueryService;