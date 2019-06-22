'use strict';

class workCenterFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workCenterFormViewService( dataService );
    }
}

workCenterFormViewService.factory.$inject = [ 'dataService' ];
export default workCenterFormViewService;
