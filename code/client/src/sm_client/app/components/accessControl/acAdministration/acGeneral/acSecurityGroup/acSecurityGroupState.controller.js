// LINT_TAG 6ADC85480510F4EAE04662D35032533F2117A891D698ECC2C339CF1E968D3872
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