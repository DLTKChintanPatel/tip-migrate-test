// LINT_TAG DDE5E3BB978FF45BCEF7852866B565E136E266D1C3BF63D63E413441A83E578A
'use strict';
import $log from 'hlog';
import DMTaskCodeController from './dmTaskCode.controller';

class DMTaskCodeStateController extends DMTaskCodeController{
      constructor(dataService, dmtaskcodedomain, dmtaskcodeservice, $state, $stateParams, $q, $scope, $timeout){
        super('dmtaskcode', dataService, dmtaskcodedomain, dmtaskcodeservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default DMTaskCodeStateController;