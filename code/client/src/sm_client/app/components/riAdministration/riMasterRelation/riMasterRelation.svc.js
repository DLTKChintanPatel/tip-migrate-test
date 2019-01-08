// LINT_TAG A0BFE5A1223717764803D4A34C9717B63BD4C68DA8F1B585A9614478A860874B
'use strict';

class RiMasterRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiMasterRelationService( dataService );
    }
}

RiMasterRelationService.factory.$inject = [ 'dataService' ];
export default RiMasterRelationService;
