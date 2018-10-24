// LINT_TAG AAE98D962D62CC078E8BC6336528DDBC6FBBF4622C3179AC5D5A7CA491940550
'use strict';

class locationCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeQueryService( dataService );
    }
}

locationCodeQueryService.factory.$inject = [ 'dataService' ];
export default locationCodeQueryService;
