// LINT_TAG CEC7E4289610598C9DF184E15BF232829B5A465E6E9CA9DF0F41DEA4F2B63993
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