'use strict';

class tmSetupCommentsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmSetupCommentsService( dataService );
    }
}

tmSetupCommentsService.factory.$inject = [ 'dataService' ];
export default tmSetupCommentsService;