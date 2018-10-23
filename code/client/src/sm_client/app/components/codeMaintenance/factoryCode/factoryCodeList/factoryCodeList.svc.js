// LINT_TAG 27C148312648FE0BCFA6C0B82C1466A89FE72BE89634FF4CC5F8CD321B897044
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
