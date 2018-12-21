// LINT_TAG A468DA4265038C3C7B2405B46C8B834E59767FC4313AB4E8B83D3544A2122C1E
'use strict';

class assetStatusListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusListService( dataService );
    }
}

assetStatusListService.factory.$inject = [ 'dataService' ];
export default assetStatusListService;
