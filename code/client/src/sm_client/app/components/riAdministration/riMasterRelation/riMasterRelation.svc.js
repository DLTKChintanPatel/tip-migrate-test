// LINT_TAG F0074340C54AC2965B2FE33B3B594E41576481395F0C13EB1658DB65C2D1D9E9
'use strict';

class RiMasterRelationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiMasterRelationService( dataService );
    }

    getPartInformationforCurrentBU(params) {
        return this.dataService.getPartNumberList( params ).then(result => result.data);
    }
}

RiMasterRelationService.factory.$inject = [ 'dataService' ];
export default RiMasterRelationService;
