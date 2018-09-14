// LINT_TAG 2C530D3A2028A0FAC204EF530D83D0623E7AFF7BEBEC1D1EC727D2497B3952F0
'use strict';
import $log from 'hlog';

class contractToProgramRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToProgramRelationListService(dataService);
    }
}

contractToProgramRelationListService.factory.$inject = ['dataService'];
export default contractToProgramRelationListService;