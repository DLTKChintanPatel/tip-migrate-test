// LINT_TAG B0365296CBBBE119E86426C6C5C536FF76DFAD53E6305431B4B564201A515872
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