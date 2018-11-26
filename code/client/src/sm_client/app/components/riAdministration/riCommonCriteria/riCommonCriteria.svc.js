// LINT_TAG A634B49A373735D4D927E893A80BB7A83F4EDA5169649E13C6ABB2473B43490A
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
