// LINT_TAG 2BB456B15E945824B638C4DBEC83863113DE93362FA9609FCE7E74AC70BCCF8A
'use strict';

class RiPriorityByPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteRiPriority(params) {
        return this.dataService.deleteRiPriority(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPartNumberService( dataService );
    }
}

RiPriorityByPartNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberService;