// LINT_TAG EC031489C67DDCCD5126CD66515F15499423DA4631C165211A32BD4B9AFAD6C3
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