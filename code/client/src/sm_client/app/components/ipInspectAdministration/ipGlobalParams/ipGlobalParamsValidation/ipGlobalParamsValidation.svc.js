// LINT_TAG 2220A08E96047108377F7F6051A51263D9C39A57A34C1DD30D397ED42C41D844
'use strict';

class ipGlobalParamsValidationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ipGlobalParamsValidationService( dataService );
    }
}

ipGlobalParamsValidationService.factory.$inject = [ 'dataService' ];
export default ipGlobalParamsValidationService;
