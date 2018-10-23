// LINT_TAG 62263D5B4825CD7625270F51802689C08FEB46EFA1A18EA7400D7460D57048F2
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
