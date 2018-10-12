// LINT_TAG F5C943BAB35197A25E4A81C4BCDAE8F67F926DC129016DD49A3CE188F76130B5
'use strict';
import $log from 'hlog';
import AcSecurityGroupController from './acSecurityGroup.controller';

class AcSecurityGroupStateController extends AcSecurityGroupController{
      constructor(dataService, acsecuritygroupdomain,acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout){
        super('acSecurityGroupController', dataService, acsecuritygroupdomain,acsecuritygroupservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default AcSecurityGroupStateController;