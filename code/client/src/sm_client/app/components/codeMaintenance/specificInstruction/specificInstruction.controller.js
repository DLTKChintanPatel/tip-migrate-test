'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class SpecificInstructionController extends ComponentController{
    constructor(name, dataService, specificInstructionDomain, specificInstructionService, $state, $stateParams, $q, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.domain = specificInstructionDomain;
        this.specificInstructionScope = $scope;
        this.Scope = $scope.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
    }

    copyHeader() {

    }

    firstRecord() {

    }

    prevRecord() {

    }

    nextRecord() {

    }

    lastRecord() {

    }

    createNewSpecificInstruction() {

    }

    deleteSpecificInstruction() {

    }

    saveData() {

    }

    cancelData() {

    }

}

export default SpecificInstructionController;
