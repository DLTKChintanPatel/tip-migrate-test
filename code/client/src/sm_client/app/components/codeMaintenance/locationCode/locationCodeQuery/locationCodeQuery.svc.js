// LINT_TAG 9BE2CEBEDA6074CC5CCF46B8A6E0D1B77DF5A4BD8021DE22C80AFA20C76EB258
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
