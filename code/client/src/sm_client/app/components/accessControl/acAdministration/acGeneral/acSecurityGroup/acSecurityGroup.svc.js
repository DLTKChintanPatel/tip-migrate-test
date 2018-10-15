// LINT_TAG F254E6D05D60EEA73A862BD50540A6103F5FA564AF3771166ABEF12E47770126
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
