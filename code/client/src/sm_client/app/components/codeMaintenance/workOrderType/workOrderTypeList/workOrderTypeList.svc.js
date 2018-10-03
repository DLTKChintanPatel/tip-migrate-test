// LINT_TAG 6DB7A6473085C5EDD078B0032DCF0BC587E9F310DDB00C0560D247D8694E17A1
'use strict';

class workOrderTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeListService( dataService );
    }
}

workOrderTypeListService.factory.$inject = [ 'dataService' ];
export default workOrderTypeListService;