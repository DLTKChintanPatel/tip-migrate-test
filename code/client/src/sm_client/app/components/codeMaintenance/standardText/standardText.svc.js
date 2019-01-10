// LINT_TAG 9A9E61B10D54D81E9A4D72ED0AFE6FEDBE3B90EA72C042DB9768DB958B050BF7
'use strict';

class StandardTextService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveStandardText(params) {
        return this.dataService.updateSaveStandardText(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StandardTextService( dataService );
    }
}

StandardTextService.factory.$inject = [ 'dataService' ];
export default StandardTextService;