// LINT_TAG A8D772F3457D1E295F5F3478D07DDD23D54402FE7F4058DE17FD675675FE5A9E
'use strict';

class partGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupFormViewService( dataService );
    }
}

partGroupFormViewService.factory.$inject = [ 'dataService' ];
export default partGroupFormViewService;
