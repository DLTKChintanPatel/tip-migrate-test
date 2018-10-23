// LINT_TAG 7CACAB08E03541386D4C5A9245C6A0EC90392CD614195A0AE709C7BB3A3CC8C2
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
