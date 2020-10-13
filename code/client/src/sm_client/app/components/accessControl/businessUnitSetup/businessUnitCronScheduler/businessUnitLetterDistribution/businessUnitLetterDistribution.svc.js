// LINT_TAG 34146BA48CBFC11D8BB42269B8C70B588D2D670AF148E0012CF5A30282A9880E
'use strict';

class businessUnitLetterDistributionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getAgentDetail(request) {
        return this.dataService.getAgentDetail(request).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new businessUnitLetterDistributionService( dataService );
    }
}

businessUnitLetterDistributionService.factory.$inject = [ 'dataService' ];
export default businessUnitLetterDistributionService;
