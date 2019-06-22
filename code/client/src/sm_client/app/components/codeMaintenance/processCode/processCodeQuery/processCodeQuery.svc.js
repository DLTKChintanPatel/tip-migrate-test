// LINT_TAG DB918A01764AF641BFF56B20AA03E337BAECA4B4ECC7C300512CD8B0ABBE2D4B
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