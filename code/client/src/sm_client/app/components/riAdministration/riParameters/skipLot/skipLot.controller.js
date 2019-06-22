// LINT_TAG AFD524068AA8165BE2A7BFA74AFD1C1AE77CB08791C441C51E51EA8FE651F419
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
class SkipLotController extends RiParametersController {
    constructor(skipLotService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("skipLot", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.skipLotService = skipLotService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;

        let self = this;

        this.checkBoxes = [
            'skipactive',
            'skipLotReject',
            'skipLotScrap',
            'skipLotMrb',
        ];
    }

    openLoginIdFindForm(){
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(data){
        this.domain.currentSelectedRevision.skipLotEmailTo = data[0].loginId;
        angular.element('#loginIdQuery').modal('hide');
    }

}

export default SkipLotController;
