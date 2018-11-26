// LINT_TAG 780413EC95F6F28423DAA85E941B79305A97D8E61A65E165D57C415F6F6E9BAB
'use strict';

class IntervalTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IntervalTypeService( dataService );
        }
    
}

IntervalTypeService.factory.$inject = [ 'dataService' ];
export default IntervalTypeService;
