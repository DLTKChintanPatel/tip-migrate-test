// LINT_TAG E8BBB334BF02C54495B519B12A759A680E0A81576EC98BEA18D01BBBD2065C1C
'use strict';

class MDCategoryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MDCategoryService( dataService );
    }
}

MDCategoryService.factory.$inject = [ 'dataService' ];
export default MDCategoryService;