// LINT_TAG F8CBA776CA678F38ADF0AD766F442A104239106D47087FCF99A42186F81C9E7F
'use strict';

class workOrderTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workOrderTypeQueryService( dataService );
    }
}

workOrderTypeQueryService.factory.$inject = [ 'dataService' ];
export default workOrderTypeQueryService;