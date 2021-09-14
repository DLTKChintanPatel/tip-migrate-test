// LINT_TAG D526526B7BAF9161CF26A4C642065CCAF64B6826FBBDA2832AB7792B2B14C8DB
'use strict';

import CmTypeController from '../cmType.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class CmTypeActivationController extends CmTypeController {
    constructor(cmTypeActivationService, dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("cmTypeActivation", dataService, cmTypeService, cmTypeDomain, $state, $q, $scope, $timeout, messageDialogBoxService);

        this.cmTypeActivationService = cmTypeActivationService;
        let self = this;

        this.initializeDataFields();

        this.scope.$on('CM_TYPE_RECORD_DELETED', function () {
            self.setScreenReadOnly();
        });
    }

    initializeDataFields() {
        this.cmStyleList = [
            {
                "value": "documentManagementChangeRequest",
                "label": this.vari[0].DOCUMENT_MANAGEMENT_CHANGE_REQUEST
            },
            {
                "value": "engineeringChangeRequest",
                "label": this.vari[0].ENGINEERING_CHANGE_REQUEST
            },
            {
                "value": "manufacturingOrQualityChangeRequest",
                "label": this.vari[0].MANUFACTUING_OR_QUALITY_CHANGE_REQUEST
            },
            {
                "value": "manufacturingPlanChangeRequest",
                "label": this.vari[0].MANUFACTURING_PLAN_CHANGE_REQUEST
            },
            {
                "value": "standardChangeRequest",
                "label": this.vari[0].STANDARD_CHANGE_REQUEST
            },
            {
                "value": "supplierChangeRequest",
                "label": this.vari[0].SUPPLIET_CHANGE_REQUEST
            }
        ];
    }

    openLoginIdFindForm(loginIdFindFormFor) {
        this.loginIdFindFormFor = loginIdFindFormFor;
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        angular.element('#loginIdQuery').modal('hide');
        if (selectedRows && selectedRows.length > 0 && selectedRows[0].loginId) {
            this.domain.currentSelectedRecord[this.loginIdFindFormFor] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    openAssigneeFind(assignFor) {
        this.assigneeFindFor = assignFor;
        openPersonApprovalGroupModal(this, "CM_TYPE", false, false);
    }

    approvalGroupFindFormGridClickOK(newAssignee) {
        this.domain.currentSelectedRecord[this.assigneeFindFor] = newAssignee;
        this.dataModified();
    }
}

export default CmTypeActivationController;
