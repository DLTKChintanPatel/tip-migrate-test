// LINT_TAG AAD096D281AD3F9B984904F2BD302D47C31E506D26BCC8BA7D344D8B0B963647
'use strict';
import TitleOccupationController from './titleOccupation.controller'

class TitleOccupationStateController extends TitleOccupationController{
    constructor(dataService, titleOccupationDomain, titleOccupationService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService){
        super('titleoccupation', dataService, titleOccupationDomain, titleOccupationService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default TitleOccupationStateController;
