// LINT_TAG 22C0F8C499BAFF2D6DFE620AE47F5C7CDBE484E810DB751831E2CAD5F8ABD6F1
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