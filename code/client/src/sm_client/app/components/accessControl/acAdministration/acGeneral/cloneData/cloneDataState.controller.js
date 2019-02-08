// LINT_TAG 6218531B220A2337E92A836C6D36C8CEA2C078646AE0E87C8663144A3C81EA98
'use strict';
import $log from 'hlog';
import CloneDataController from './cloneData.controller';

class CloneDataStateController extends CloneDataController{
      constructor(dataService, clonedatadomain, clonedataservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('cloneDataController', dataService, clonedatadomain, clonedataservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default CloneDataStateController;