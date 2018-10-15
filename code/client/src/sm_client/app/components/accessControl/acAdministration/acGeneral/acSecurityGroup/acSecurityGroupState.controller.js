// LINT_TAG CA080533CB38BB44B858AF9BA00F7862A9BE21BFECF2C96AC1A4B3ADF45AC197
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