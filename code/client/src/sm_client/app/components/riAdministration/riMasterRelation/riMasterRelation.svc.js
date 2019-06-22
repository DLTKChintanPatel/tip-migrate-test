// LINT_TAG 8C8CD1A5064BAC440563D1C2EB0D97DD3D928F6B04ED6C9EFFDEFE86BF21DABB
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
