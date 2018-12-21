// LINT_TAG 5F1A731700AB24125E5D7BD46D6AA85385B4FFA2DE2EE0EE4B2EC39E4122B4E5
'use strict';

class ActionFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateActionCode(params) {
        return this.dataService.saveOrUpdateActionCode(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new ActionFormViewService( dataService );
    }
}

ActionFormViewService.factory.$inject = [ 'dataService' ];
export default ActionFormViewService;
