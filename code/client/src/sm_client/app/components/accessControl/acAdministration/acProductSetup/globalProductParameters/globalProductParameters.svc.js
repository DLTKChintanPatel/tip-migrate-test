// LINT_TAG F155CD4BB402DAC2702D09D71CD84C20EB4C361E03B01F9B1D7275A9B0E6B37E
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
