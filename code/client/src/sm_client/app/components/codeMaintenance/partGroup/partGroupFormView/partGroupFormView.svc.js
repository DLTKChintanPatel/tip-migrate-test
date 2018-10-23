// LINT_TAG 8E7ADDB2F97F6B9B60325E45E465D617B0A3B58DFE519B6B7A9D5ADEB3B83F75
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
