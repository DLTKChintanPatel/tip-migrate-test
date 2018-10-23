// LINT_TAG DFB20492E2ED3F954B132C5999FA2C428E66F0D5472D8C0D77387700A26CD67B
'use strict';

class commodityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeQueryService( dataService );
    }
}

commodityCodeQueryService.factory.$inject = [ 'dataService' ];
export default commodityCodeQueryService;
