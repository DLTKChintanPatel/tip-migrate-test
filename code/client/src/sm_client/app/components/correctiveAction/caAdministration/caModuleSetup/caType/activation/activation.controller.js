// LINT_TAG 442664C693DB0D7A011D58EFDA6CDC127313D03E6BBDA859085B20EE20F95FE5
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
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        let self = this;

        this.scope.$on('CA_TYPE_RECORD_CHANGED', (event, arg) => {
            this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        });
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
        if(this.isTypeStyleStandard){
            this.domain.currentSelectedRecord.emergencyResponseValue = false;
            this.domain.currentSelectedRecord.containmentValue = false;
            this.domain.currentSelectedRecord.useRiskAssessmentValue = false;
            this.domain.currentSelectedRecord.effectivenessValue = false;
            this.domain.currentSelectedRecord.mustEnterContainmentTextValue = false;
            this.domain.currentSelectedRecord.mustEnterEffectivenessTextValue = false;
        }else {
            this.domain.currentSelectedRecord.emergencyResponseValue = true;
            this.domain.currentSelectedRecord.containmentValue = true;
            this.domain.currentSelectedRecord.useRiskAssessmentValue = false;
            this.domain.currentSelectedRecord.effectivenessValue = true;
            this.domain.currentSelectedRecord.mustEnterContainmentTextValue = false;
            this.domain.currentSelectedRecord.mustEnterEffectivenessTextValue = false;
        }
        this.dataModified();
    }
}

export default ActivationController;