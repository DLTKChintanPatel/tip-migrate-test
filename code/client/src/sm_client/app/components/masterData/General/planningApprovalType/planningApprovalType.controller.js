// LINT_TAG 10FF2432CE9CB6C23B8C941B4F38F3EE573DE3C23E9CD3D27142AB24670EE939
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
        

        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" || !this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType ) {
            this.domain.screenIsViewOnly = true;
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
        let warningMessage = btnName == 'Delete' ?
            this.vari[0].ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_RECORD : this.vari[0].REACTIVATE_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    const params = {
                        businessUnit: this.userData.businessUnit,
                        plannApprTypePk: this.domain.currentSelectedRecord.gPlanningApprovalTypePk 
                    };
                    
                    this.planningApprovalTypeService
                        .deleteOrReactivateApprovalType(params).then(response2 => {
                            if (response2.message) {
                                this.messageDialogBoxService.show(response2.message,
                                    this.enums.MESSAGE_DIALOG_BOX.OK)
                            }
                            else {
                                this.domain.recordDeleted();
                                this.scope.$broadcast('APPROVAL_TYPE_DELETED');
                            }
                        })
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
