// LINT_TAG D5AF1C916F9409FD630795EE8EEFD5927B7739301E95A82375A4992D04666366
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
