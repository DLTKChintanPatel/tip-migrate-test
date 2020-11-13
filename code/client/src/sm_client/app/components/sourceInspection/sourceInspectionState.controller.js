
'use strict';
import $log from 'hlog';
import SourceInspectionController from './sourceInspection.controller';

//This controller is used by the sourceInspection directive.  It just passes the name to SourceInspectionController
//Place any required functionality for SourceInspection state in SourceInspectionController, not here. 
class SourceInspectionStateController extends SourceInspectionController{
      constructor(dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout, sourceinspectionservice, messageDialogBoxService){
        super('sourceInspection', dataService, sourceinspectiondomain, sourceinspectionservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default SourceInspectionStateController;