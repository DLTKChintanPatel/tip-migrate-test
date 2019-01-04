// LINT_TAG 3CF142DD63FC0B52462DB05140D92C364920D76F9584C99D409DDB0DBAF8A50E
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
