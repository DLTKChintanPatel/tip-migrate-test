// LINT_TAG BD769BEC94A08D71849D242DC0CCEA0480EBEA3F44DD8A134BF86B1F61D3778E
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
