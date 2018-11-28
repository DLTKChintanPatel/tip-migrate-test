// LINT_TAG D64D38C6580821D0D116929718CBF577CAB27AF23EB73CF20DA4EA4336674E49
'use strict';

class RiPriorityByProjectService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteRiPriority(params) {
        return this.dataService.deleteRiPriority(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByProjectService( dataService );
    }
}

RiPriorityByProjectService.factory.$inject = [ 'dataService' ];
export default RiPriorityByProjectService;