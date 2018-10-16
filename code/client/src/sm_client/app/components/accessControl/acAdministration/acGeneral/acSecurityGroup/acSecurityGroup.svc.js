// LINT_TAG 1E007A8A7423FB3018C640CA9D2C6F59744C617C2B53B3E05EE2C035827F5E31
'use strict';

class AcSecurityGroupService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateSecurityGroup(params){
        return this.dataService.saveOrUpdateSecurityGroup(params).then(result => result.data.data);
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new AcSecurityGroupService( dataService );
    }
}

AcSecurityGroupService.factory.$inject = [ 'dataService' ];
export default AcSecurityGroupService;
