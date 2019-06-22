// LINT_TAG 9DC38FA2A17FC72697D02388CB556A657ADE837E992E80142B647F8F929C4707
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
