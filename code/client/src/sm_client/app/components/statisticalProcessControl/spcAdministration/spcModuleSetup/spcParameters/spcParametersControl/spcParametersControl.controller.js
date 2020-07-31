// LINT_TAG 49208BF285B1BC97950CFA9A28A06D9E286E8DF876C31EE979EAEE3DA0533F80
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class SpcParametersControlController extends SpcParametersController {
    constructor(spcParametersControlService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersControl", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.spcParametersControlService = spcParametersControlService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    openLoginIdForm(loginIdFor) {
        if (this.domain.creatingNewRecord && this.domain.currentSelectedRecord.activateControlRulesValue) {
            this.loginIdFor = loginIdFor;
            angular.element("#loginIdQuery").modal("show");
            openLoginIdFindForm(this);
        }
    }

    loginIdFindFormGridClickOK(selectedRoW) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRoW && selectedRoW[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFor] = selectedRoW[0].loginId;
        }
    }
}

export default SpcParametersControlController;