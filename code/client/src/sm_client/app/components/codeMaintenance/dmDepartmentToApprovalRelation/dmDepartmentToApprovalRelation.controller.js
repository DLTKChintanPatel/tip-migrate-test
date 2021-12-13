// LINT_TAG 373BF0E4914A35A9A20205CCE5ABBF97D3E048F0B94244C8A3FDDB114D4C9874
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

class DMDepartmentToApprovalRelationController extends ComponentController {
    constructor(name, dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, dmDepartmentToApprovalRelationDomain);
        this.domain = dmDepartmentToApprovalRelationDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmDepartmentToApprovalRelationService = dmDepartmentToApprovalRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.validateUnAuthorizedAccess("DMfrmDepartmentToApproval657");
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

        this.domain.screenReadOnly = true;
        if (this.userData.menuAccessMap["DMfrmDepartmentToApproval657"]
            && this.userData.menuAccessMap["DMfrmDepartmentToApproval657"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }
    }

    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentGridResults.length - 1;
            this.setRecord(this.domain.currentGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('DM_DEPARTMENT_RECORD_CHANGED');
    }

    allowNext() {
        return !this.domain.recordEdited && this.domain.currentGridResults.length && this.domain.currentRecordIndex != this.domain.currentGridResults.length - 1;
    }

    allowPrev() {
        return !this.domain.recordEdited && this.domain.currentGridResults.length && this.domain.currentRecordIndex;
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }

    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            if (this.name != "dmDepartmentToApprovalRelation") {
                this.openSaveCancelWarningModal();
            }
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.showWarningMessage("SAVE_DATA_WARNING");
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
export default DMDepartmentToApprovalRelationController;