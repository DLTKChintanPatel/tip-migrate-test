// LINT_TAG D4A1D71089039FC886FD12A2BF3025AF89D8E76EF82983AE5E79EF82EEF78CB9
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
