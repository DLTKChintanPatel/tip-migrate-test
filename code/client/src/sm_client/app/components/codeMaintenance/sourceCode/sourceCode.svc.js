// LINT_TAG B212C8829531AA50BE3E89EC5F48B3BFAD954EE3A4D92179E504FC2DFA8681B1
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