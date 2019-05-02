'use strict';

class tmSetupCommentsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new tmSetupCommentsService( dataService );
    }
}

tmSetupCommentsService.factory.$inject = [ 'dataService' ];
export default tmSetupCommentsService;