// LINT_TAG 5FC7D662E9B26475B8B30A2275457C733F584709777D9594FFF21846C6E8A882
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