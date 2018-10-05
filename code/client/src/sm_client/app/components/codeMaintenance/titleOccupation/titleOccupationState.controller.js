// LINT_TAG B9B9207E1944047E5EA376A72CC11341E29345E1EF87581119E771CF1C9C7AC7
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
