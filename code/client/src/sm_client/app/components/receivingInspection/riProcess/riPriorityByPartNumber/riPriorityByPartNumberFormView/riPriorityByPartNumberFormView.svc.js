// LINT_TAG B4E510BB9EC417E31EE7AB933072DADE53840115E7E27501C9A1D0404AE6F966
'use strict';

class RiPriorityByPartNumberFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRiPriority(params) {
        return this.dataService.saveOrUpdateRiPriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new RiPriorityByPartNumberFormViewService( dataService );
    }
}

RiPriorityByPartNumberFormViewService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberFormViewService;
