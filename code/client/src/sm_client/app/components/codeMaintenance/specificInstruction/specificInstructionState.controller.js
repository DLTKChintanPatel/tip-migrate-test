'use strict';
import SpecificInstructionController from './specificInstruction.controller'

class SpecificInstructionStateController extends SpecificInstructionController{
    constructor(dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope, $timeout){
        super('specificinstruction', dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate(){
        super.activate();
    }
}

export default SpecificInstructionStateController;