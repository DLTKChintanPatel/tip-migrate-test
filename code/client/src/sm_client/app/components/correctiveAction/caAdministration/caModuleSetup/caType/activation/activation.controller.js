// LINT_TAG 336C825E261E528282C7AAD3E3B896C9E0360C43DA6642FB3F98B710B6963513
'use strict';
import $log from 'hlog';
import CaTypeController from '../caType.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openNotificationTemplateFindForm } from '../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class ActivationController extends CaTypeController {
    constructor(activationService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $location, $timeout, caTypeService, messageDialogBoxService) {
        super("activation", caTypeService, dataService, $state, caTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.activationService = activationService;
        this.parentScope = $scope.$parent.$parent;
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        let self = this;

        this.scope.$on('CA_TYPE_RECORD_CHANGED', (event, arg) => {
            $log.info("CA_TYPE_RECORD_CHANGED: ", event, arg);
            self.isTypeStyleStandard = self.domain.currentSelectedRecord.typeStyle == 'S';
        });
    }

    openLoginIdFindForm(loginIdFindFormFor) {
        this.loginIdFindFormFor = loginIdFindFormFor;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRows && selectedRows[0] && selectedRows[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFindFormFor] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    openAssigneeFind(assignFor) {
        this.assigneeFindFor = assignFor;
        openPersonApprovalGroupModal(this, "CA_TYPE", false, false);
    }

    approvalGroupFindFormGridClickOK(newAssignee) {
        this.domain.currentSelectedRecord[this.assigneeFindFor] = newAssignee;
        this.dataModified();
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'CA');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.caTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
        }
    }

    changedTypeStyle() {
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        if (this.isTypeStyleStandard) {
            this.domain.currentSelectedRecord.emergencyResponseValue = false;
            this.domain.currentSelectedRecord.containmentValue = false;
            this.domain.currentSelectedRecord.useRiskAssessmentValue = false;
            this.domain.currentSelectedRecord.effectivenessValue = false;
            this.domain.currentSelectedRecord.mustEnterContainmentTextValue = false;
            this.domain.currentSelectedRecord.mustEnterEffectivenessTextValue = false;
        } else {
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