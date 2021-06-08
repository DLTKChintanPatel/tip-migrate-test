// LINT_TAG 9286DC4D4EE91F5517F0709E2F32954B2A88E3373CD87870A4E75BB835D4683E
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openNotificationTemplateFindForm } from '../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller';

class RskTypeActivationController extends RskTypeController {
    constructor(rskActivationService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $location, $timeout, rskTypeService, messageDialogBoxService) {
        super("activation", rskTypeService, dataService, $state, rskTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.rskActivationService = rskActivationService;
        this.parentScope = $scope.$parent.$parent;
        this.messageDialogBoxService = messageDialogBoxService;
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        let self = this;

        this.scope.$on('RSK_TYPE_RECORD_CHANGED', (event, arg) => {
            $log.info("RSK_TYPE_RECORD_CHANGED: ", event, arg);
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

    validateLoginId(field) {
        if (this.domain.currentSelectedRecord[field]) {
            let params = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.dataService.validateAssignToData(params, true).then(result => {
                if (result.data.message) {
                    let warningMessage = this.getVariMessage(result.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = angular.copy(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }
    effectivenessChanged() {
        if (this.domain.currentSelectedRecord.effectivenessValue == 'F' || this.domain.currentSelectedRecord.effectivenessValue == false) {
            this.domain.currentSelectedRecord.rskTypeExt.dfltEffectivenessDays = "";
            this.domain.currentSelectedRecord.rskTypeExt.useDateEffectivenessDue = "F";
        }
        this.dataModified();
    }

    openAssigneeFind(assignFor) {
        this.assigneeFindFor = assignFor;
        openPersonApprovalGroupModal(this, "RSK_TYPE", false, false);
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
            this.domain.currentSelectedRecord.rskTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
        }
    }

    validateNotificationTemplate() {
        if (!this.domain.currentSelectedRecord.rskTypeExt.notiTempltReassigned) {
            return;
        }
        let params = {
            "moduleType":   'RSK',
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getNotificationTemplates(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let templateList = data.notificationTemplateList ? data.notificationTemplateList : [];
                for (let item of templateList) {
                    if (this.domain.currentSelectedRecord.rskTypeExt.notiTempltReassigned == item.description) {
                        return;
                    }
                }
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_NOTIFICATION_TEMPLATE'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#notificationTemplate').focus();
                    }, 0);
                });
            }
        });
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

export default RskTypeActivationController;
