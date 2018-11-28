// LINT_TAG 163DA664C40449B6734ACA618471A40D0586ACFEF0FCE51FCF63E9C9E887A9E8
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