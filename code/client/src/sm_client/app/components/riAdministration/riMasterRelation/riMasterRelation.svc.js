// LINT_TAG 33C62E4E76A3AC4DC6C1600DD6FC9B7D1C640C542E1A61D80466BA47FC89ED2A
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
