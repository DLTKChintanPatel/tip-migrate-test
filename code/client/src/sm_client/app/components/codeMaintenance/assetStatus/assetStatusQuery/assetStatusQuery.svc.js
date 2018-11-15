// LINT_TAG 67DB9D51E19C78815A79CFF68F7C5CC133B235A757F481C59FDF975493E28D53
'use strict';

class assetStatusQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetStatusQueryService( dataService );
    }
}

assetStatusQueryService.factory.$inject = [ 'dataService' ];
export default assetStatusQueryService;
