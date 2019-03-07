// LINT_TAG 249DFCD1447951D6E8A5A5794F7A099D13932E95D6C9BC41ECB6FAA39545C8F8
'use strict';
import $log from 'hlog';
import ViewDpmResultsController from './viewDpmResults.controller';

class ViewDpmResultsStateController extends ViewDpmResultsController{
      constructor(dataService, viewdpmresultsdomain, viewdpmresultsservice, $state, $stateParams, $q, $scope){
        super('viewDpmResults', dataService, viewdpmresultsdomain, viewdpmresultsservice, $state, $stateParams, $q, $scope);
        this.scope = $scope;
        this.activate();
    }   
    activate() {
        super.activate();        
    }    
}

export default ViewDpmResultsStateController;
