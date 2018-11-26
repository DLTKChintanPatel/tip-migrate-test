// LINT_TAG 4D9CD07E6EF24FF20571A29EBCB75FD11DFBADC269A2095E664EEF83F44EF467
'use strict';

class dmTaskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmTaskCodeQueryService( dataService );
    }
}

dmTaskCodeQueryService.factory.$inject = [ 'dataService' ];
export default dmTaskCodeQueryService;