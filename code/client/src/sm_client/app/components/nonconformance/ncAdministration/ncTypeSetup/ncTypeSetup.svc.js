'use strict';

class ncTypeSetupService{    
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ncTypeSetupService( dataService );
    }
}

ncTypeSetupService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupService;