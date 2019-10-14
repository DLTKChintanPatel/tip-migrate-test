// LINT_TAG F1DD6513FF2CCBF70B25DB7349713057EF8B3BDE088D69CCE839FC67C1F041A5
'use strict';
import ChTypeController from '../chType.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openNotificationTemplateFindForm } from "../../../../../common/notificationTemplateFindForm/notificationTemplateFindForm.controller";

class ChActivationController extends ChTypeController {
    constructor(chActivationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chActivation", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chActivationService = chActivationService;
        this.parentScope = $scope.$parent.$parent;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;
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

    openPersonApprovalGroupModal(loginIdForCC) {
        this.loginIdForCC = loginIdForCC;
        angular.element('#reassignModel').modal('show');
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP');
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
        angular.element('#reassignModel').modal('hide');
        if (selectedRows && selectedRows[0]) {
            if (selectedRows[0].apprGrp || selectedRows[0].description) {
                this.domain.currentSelectedRecord[this.loginIdForCC] = selectedRows[0].apprGrp;
                this.dataModified();
            } else if (selectedRows[0].loginId) {
                this.domain.currentSelectedRecord[this.loginIdForCC] = selectedRows[0].loginId;
                this.dataModified();
            }
        }
    }

    changedTypeStyle() {
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        this.dataModified();
    }

    openNotificationTemplateFindForm() {
        openNotificationTemplateFindForm(this, 'CH');
    }

    notificationTemplateGridClickOK(template) {
        if (template) {
            this.domain.currentSelectedRecord.chTypeExt.notiTempltReassigned = template.description;
            this.dataModified();
        }
    }
}

export default ChActivationController;
