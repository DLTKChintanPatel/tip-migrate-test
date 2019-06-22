// LINT_TAG 758DC216937F14AC806A6B97C13736654BC0A1360D2F84E68B0B47B1FD1F69A9
'use strict';

class repairOrderFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new repairOrderFormViewService( dataService );
    }
}

repairOrderFormViewService.factory.$inject = [ 'dataService' ];
export default repairOrderFormViewService;