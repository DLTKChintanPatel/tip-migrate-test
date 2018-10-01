// LINT_TAG EC8EBACA510548D9F4958F14D34C50144F6CA74754406EFEA4A5E24D6B60B8C9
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