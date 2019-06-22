// LINT_TAG 11AF03B8C95A8AF4A136FFF055EC27026C3FF433226C319A050498A2A71F6535
'use strict';

class personnelMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new personnelMasterService( dataService );
    }
}

personnelMasterService.factory.$inject = [ 'dataService' ];
export default personnelMasterService;
