// LINT_TAG 6FCF2A9F1E9D4B1E18FA7E5DC2835DA1AEFBB8D5EB3E24E626F13B6440F171E6
'use strict';

class GlobalProductParametersService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateSecurityGroup(params){
        return this.dataService.saveOrUpdateSecurityGroup(params).then(result => result.data.data);
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new GlobalProductParametersService( dataService );
    }
}

GlobalProductParametersService.factory.$inject = [ 'dataService' ];
export default GlobalProductParametersService;
