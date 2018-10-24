// LINT_TAG 7C8001BDE69C96B2B3647C9A9C457946DA961ABF653B1769E382E78C3E7249C0
'use strict';

class commodityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeFormViewService( dataService );
    }
}

commodityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default commodityCodeFormViewService;
