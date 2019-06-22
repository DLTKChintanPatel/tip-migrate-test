// LINT_TAG 4576A9DB0C5E22ADE715E3A03125DEC27F4EF67B1A12BB6664E08770840A4678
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