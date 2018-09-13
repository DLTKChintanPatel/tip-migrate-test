// LINT_TAG 5A6ABF25AD79AE73D1DA5914CFDBB7AB4B995CC91DE10618C7A7EA5E10C4EB4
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