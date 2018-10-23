// LINT_TAG B53798CBC26023B748BE434FBE1D0C96BFEF109574DF8E3142469A80C3F68DEF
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
