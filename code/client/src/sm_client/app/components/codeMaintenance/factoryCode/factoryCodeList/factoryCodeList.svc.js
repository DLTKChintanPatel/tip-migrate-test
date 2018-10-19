// LINT_TAG D7205C940096BEBDD7A33C827D24E165E13615DE91BFBD952AB8360DDBBF86B3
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
