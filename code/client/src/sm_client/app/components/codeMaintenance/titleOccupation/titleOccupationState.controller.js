// LINT_TAG E446C3355138C10AE4254AC5CDD3928291F612FBE58ACC7F4D22FBD08908210B
'use strict';
import TitleOccupationController from './titleOccupation.controller'

class TitleOccupationStateController extends TitleOccupationController{
    constructor(dataService, titleOccupationDomain, titleOccupationService, $state, $stateParams, $q, $scope, $timeout){
        super('titleoccupation', dataService, titleOccupationDomain, titleOccupationService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default TitleOccupationStateController;
