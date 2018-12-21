// LINT_TAG 3B67780DC75A1D9EF8CC79E4549BF6C7EAAC62C888FE9A278D7242E8AB028446
'use strict';
import $log from 'hlog';
import SpcPastResultsController from './spcPastResults.controller';

class SpcPastResultsStateController extends SpcPastResultsController{
      constructor(dataService, spcPastResultsDomain, spcPastResultsService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('spcPastResults', spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SpcPastResultsStateController;  