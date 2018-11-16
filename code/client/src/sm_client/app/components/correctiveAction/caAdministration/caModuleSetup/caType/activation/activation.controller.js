// LINT_TAG 9CC1C2F799A741D106A974B3F35D892E4B228BE30ED53678DCF8579C583941AF
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class ActivationController extends CaTypeController {
    constructor(activationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("activation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.activationService = activationService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
    }

    openLoginIdFindForm(loginIdFindFormFor) {
        this.loginIdFindFormFor = loginIdFindFormFor;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if(selectedRows && selectedRows[0] && selectedRows[0].loginId){
            this.domain.currentSelectedRecord[this.loginIdFindFormFor] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    changedTypeStyle() {
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        this.dataModified();
    }
}

export default ActivationController;