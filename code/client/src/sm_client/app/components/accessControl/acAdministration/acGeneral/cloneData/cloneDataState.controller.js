// LINT_TAG 8D9600137C06EC2FFE1250EF2045666267148EC81A20F85860502AA1654EB13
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