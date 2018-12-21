// LINT_TAG B45400657B30A8F2C4A0DB15F3B591DE6FEE653730E7A47E3FD4154B8168D0F5
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class SpcParametersControlController extends SpcParametersController {
    constructor(spcParametersControlService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersControl", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.spcParametersControlService = spcParametersControlService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    openLoginIdForm(loginIdFor) {
        this.loginIdFor = loginIdFor;
        angular.element("#loginIdQuery").modal("show")
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRoW){
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRoW && selectedRoW[0].loginId){
            this.domain.currentSelectedRecord[this.loginIdFor] = selectedRoW[0].loginId;
        }
    }
}

export default SpcParametersControlController;