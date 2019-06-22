'use strict';
import $log from 'hlog';
import MasterDataController from './masterData.controller';

//This controller is used by the documentViewer directive.  It just passes the name to documentViewerController
//Place any required functionality for documentViewer state in documentViewerController, not here. 
class MasterDataStateController extends MasterDataController{
      constructor(dataService, masterdatadomain, masterdataservice, $state, $stateParams, $q, $scope, $timeout){
        super('masterdata', dataService, masterdatadomain, masterdataservice, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default MasterDataStateController;