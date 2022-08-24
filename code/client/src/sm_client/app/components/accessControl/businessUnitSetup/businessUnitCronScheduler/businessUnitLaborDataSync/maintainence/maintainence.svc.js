// LINT_TAG 583D3F42F5656DA5D6C2D4D1167C574E90AA33DEF206F6488F4CBADD377C13E2
'use strict';
import $log from 'hlog';

class maintainenceListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new maintainenceListService(dataService);
    }
}

maintainenceListService.factory.$inject = [ 'dataService' ];
export default maintainenceListService;