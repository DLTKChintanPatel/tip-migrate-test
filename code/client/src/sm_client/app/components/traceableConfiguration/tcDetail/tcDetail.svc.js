'use strict';

class tcDetailService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tcDetailService( dataService );
    }
}

tcDetailService.factory.$inject = [ 'dataService' ];
export default tcDetailService;
