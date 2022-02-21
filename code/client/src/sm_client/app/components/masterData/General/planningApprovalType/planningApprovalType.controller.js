// LINT_TAG 637EC995ACBC1DF5C04476B829729A995AD0DE8ED731DA6B13FB066CB70C33F4
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';

class PlanningApprovalTypeController extends ComponentController {
    constructor(name, planningApprovalTypeService, dataService, $state, planningApprovalTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = planningApprovalTypeDomain;
        this.planningApprovalTypeService = planningApprovalTypeService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.domain.setUserData(this.userData);

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.validateUnAuthorizedAccess("MDfrmPlanningApprovalType953", "NOT_AUTHORIZED");
        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
        }
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.domain.currentSelectedRecord = this.domain.visibleItems[0];
        this.updateBtnStateAndSendBroadCast();
    }

    prevRecord() {
        let index = this.domain.currentRecordIndex - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    nextRecord() {
        let index = this.domain.currentRecordIndex + 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    lastRecord() {
        let index = this.domain.visibleItems.length - 1;
        this.domain.currentRecordIndex = index;
        this.domain.currentSelectedRecord = this.domain.visibleItems[index];
        this.updateBtnStateAndSendBroadCast();
    }

    newRecord() {
        this.domain.setEditModeBtnState();
        this.domain.formMode = this.enums.FROM_MODE_NEW;
        this.scope.$broadcast('APPROVAL_TYPE_ADD');
        this.$state.go('app.planningapprovaltype.planningapprovaltypeformview');
    }

    deleteOrReactiveRecord(btnName) {
        let warningMessage;
        if (btnName == 'Delete') {
            warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        } else {
            warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
            warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_APPROVAL_TYPE);
        }
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const params = {
                        "businessUnit":    this.userData.businessUnit,
                        "plannApprTypePk": this.domain.currentSelectedRecord.gPlanningApprovalTypePk
                    };

                    this.planningApprovalTypeService
                        .deleteOrReactivateApprovalType(params).then(response2 => {
                            if (response2.message) {
                                //DUPLICATE_RECORD_IN_OTHER_BU
                                let warningMessage = this.vari[0][response2.message];
                                warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_APPROVAL_TYPE);
                                this.messageDialogBoxService.show(warningMessage,
                                    this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                this.domain.recordDeleted();
                                this.scope.$broadcast('APPROVAL_TYPE_DELETED');
                            }
                        });
                }
            });
    }

    acceptChange() {
        this.scope.$broadcast('APPROVAL_TYPE_ACCEPT');
    }
    cancelChange() {
        this.scope.$broadcast('APPROVAL_TYPE_CANCEL');
    }

    updateBtnStateAndSendBroadCast() {
        this.domain.setBrowseModeBtnState();
        this.scope.$broadcast('APPROVAL_TYPE_RECORD_CHANGED');
    }
}
export default PlanningApprovalTypeController;
