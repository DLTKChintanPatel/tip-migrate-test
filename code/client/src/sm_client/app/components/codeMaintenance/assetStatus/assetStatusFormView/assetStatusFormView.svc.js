// LINT_TAG 3061DB4E9CF3695F37A4E57C6DB37D42EAC5CC50D1096DB7E309E02C4907E824
'use strict';

class assetStatusFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusFormViewService( dataService );
    }
}

assetStatusFormViewService.factory.$inject = [ 'dataService' ];
export default assetStatusFormViewService;
