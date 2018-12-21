// LINT_TAG 9671441AE764D2DE5C6932F39FFACE0F5BE366EAB9AC881B3C41FBD8E2A89528
'use strict';

class RiCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiCommonCriteriaService( dataService );
    }
}

RiCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default RiCommonCriteriaService;
