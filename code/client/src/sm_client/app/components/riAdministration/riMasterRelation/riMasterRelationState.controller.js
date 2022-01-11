// LINT_TAG B5D4B04E310193E4D98DD84E081F1635A46C62F6A9B307D820AE57DBA6D2934F
'use strict';
import $log from 'hlog';
import RiMasterRelationController from './riMasterRelation.controller';

//This controller is used by the riCommonCriteria directive.  It just passes the name to riCommonCriteriaController
//Place any required functionality for riCommonCriteria state in documentViewerController, not here. 
class RiMasterRelationStateController extends RiMasterRelationController {
    constructor (dataService, rimasterrelationdomain, rimasterrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('rimasterrelation', dataService, rimasterrelationdomain, rimasterrelationservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default RiMasterRelationStateController;