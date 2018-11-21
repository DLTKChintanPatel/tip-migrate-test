// LINT_TAG A60989D3D835AEC17D0390EDC14CA7A6CEE1A031DCF67FE562BFBE7E389E85D4
'use strict';

class RiCommonCriteriaService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiCommonCriteriaService( dataService );
    }
}

RiCommonCriteriaService.factory.$inject = [ 'dataService' ];
export default RiCommonCriteriaService;
