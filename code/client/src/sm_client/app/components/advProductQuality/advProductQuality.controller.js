// LINT_TAG CAEE0EF36103F352D362BA626DE694480732F1FC429884DC0F0DC7402A30C330

import ComponentController from '../components.controller';

class AdvProductQualityController extends ComponentController {
    constructor ( name, dataService, advProductQualityDomain, advProductQualityService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super( name, dataService, $state, $q, $scope, advProductQualityDomain);
        this.domain = advProductQualityDomain;
        this.dataService = dataService;
        this.vari = this.dataService.returnLanguage();
        this.domain.userHasEditAccess = true; //TODO
    }

    drilldownAssignedTo() {
        //ToDO
    }

    isEditingRecord() {
        //ToDO
        return true;
    }

    allowPrev() {
        //ToDO
        return true;
    }

    allowNext() {
        //ToDO
        return true;
    }

    canCreateApqRecord() {
        //ToDO
        return true;
    }

    canDeleteApqRecord() {
        //ToDO
        return true;
    }

    saveOrCancelEnabled() {
        //ToDO
        return true;
    }

    firstRecord() {
        //ToDO
    }

    prevRecord() {
        //ToDO
    }

    nextRecord() {
        //ToDO
    }

    lastRecord() {
        //ToDO
    }

    createApqRecord() {
        //ToDO
    }

    deleteApqRecord() {
        //ToDO
    }

    saveChanges() {
        //ToDO
    }

    cancelChanges() {
        //ToDO
    }

    downloadReport() {
        //ToDO
    }
}

export default AdvProductQualityController;
