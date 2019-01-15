// LINT_TAG 6B9B83AA56C91A41AEBDC1C42C0C27C3047ACB42B2F622CDEAFE4C2C4A3EEE04
'use strict';

class SourceCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveSourceCode(params) {
        return this.dataService.updateSaveSourceCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new SourceCodeService( dataService );
    }
}

SourceCodeService.factory.$inject = [ 'dataService' ];
export default SourceCodeService;