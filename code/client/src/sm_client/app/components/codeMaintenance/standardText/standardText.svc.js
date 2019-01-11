// LINT_TAG 94279310A2519A15204F761D7A6D27B0987E67CC5CC89DC8FD0D30B0A85EA103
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