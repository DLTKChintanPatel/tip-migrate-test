// LINT_TAG 287E35CD80E0EA7C8DFCBE46F3252BBCBC1FBB9F204B2F6C6947F330DBCD3743
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openPersonApprovalGroupModal } from '../../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class ChActivationController extends ChTypeController {
    constructor(chActivationService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chActivation", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chActivationService = chActivationService;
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

    openPersonApprovalGroupModal(loginIdForCC) {
        this.loginIdForCC = loginIdForCC;
        angular.element('#reassignModel').modal('show');
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP');
    }

    approvalGroupFindFormGridClickOK(selectedRows) {
        angular.element('#reassignModel').modal('hide');
        if(selectedRows && selectedRows[0] && selectedRows[0].loginId){
            this.domain.currentSelectedRecord[this.loginIdForCC] = selectedRows[0].loginId;
            this.dataModified();
        }
    }

    changedTypeStyle() {
        this.isTypeStyleStandard = this.domain.currentSelectedRecord.typeStyle == 'S';
        this.dataModified();
    }
}

export default ChActivationController;