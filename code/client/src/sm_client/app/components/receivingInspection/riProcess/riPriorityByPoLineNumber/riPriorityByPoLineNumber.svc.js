// LINT_TAG B3515D4F7587576BB0AE3A40789B0DEECE55CF871D08DA09A877D1EEDB790C79
'use strict';

class RiPriorityByPoLineNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteRiPriority(params) {
        return this.dataService.deleteRiPriority(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPoLineNumberService( dataService );
    }
}

RiPriorityByPoLineNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberService;