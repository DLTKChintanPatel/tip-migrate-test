// LINT_TAG 854ECA61F89815279DF21FB2B5152EF2245DC023AA327CA67543BFE0E4DA6617
'use strict';

class factoryCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeListService( dataService );
    }
}

factoryCodeListService.factory.$inject = [ 'dataService' ];
export default factoryCodeListService;
