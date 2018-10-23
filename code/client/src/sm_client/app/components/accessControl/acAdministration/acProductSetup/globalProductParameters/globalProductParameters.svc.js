// LINT_TAG FDD4E2ADD4A9314CD4524B7F70F6CBE6E90A45301D710484EEEEFEAF3E11CA87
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
