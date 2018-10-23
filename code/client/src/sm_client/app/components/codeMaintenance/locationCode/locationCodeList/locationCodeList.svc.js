// LINT_TAG AB9C62A9090B832C374FBE79934402A23204A0F2A9E0A12D4DA0C4DEEF3CE74
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
