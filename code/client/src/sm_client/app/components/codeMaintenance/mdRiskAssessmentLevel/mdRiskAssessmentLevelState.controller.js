// LINT_TAG E7EC2976FCF04057B952D0CB7134005493D3D66F2396F2737114B6D31674D778
'use strict';
import $log from 'hlog';
import MDRiskAssessmentLevelController from './mdRiskAssessmentLevel.controller';

class MDRiskAssessmentLevelStateController extends MDRiskAssessmentLevelController{
      constructor(dataService, mdriskassessmentleveldomain, mdriskassessmentlevelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('mdriskassessmentlevel', dataService, mdriskassessmentleveldomain, mdriskassessmentlevelservice, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }   
    activate() {      
        super.activate();        
    }    
}

export default MDRiskAssessmentLevelStateController;
