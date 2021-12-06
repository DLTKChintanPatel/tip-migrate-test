// LINT_TAG 6D07AD0BD3B968FB4BF26C7C0C08343DB26839D0D83923C42579A056ADDCE835
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../../components.controller';

class ProgramToPlanApprovalRelationController extends ComponentController {
    constructor(name, programToPlanApprovalRelationService, dataService, $state, programToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, programToPlanApprovalRelationDomain);
        this.domain = programToPlanApprovalRelationDomain;
        this.programToPlanApprovalRelationService = programToPlanApprovalRelationService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();

        this.validateUnAuthorizedAccess("MDfrmProgramToPlanAprovalRelation953", "NOT_AUTHORIZED");
        if (this.userData.menuAccessMap.MDfrmProgramToPlanAprovalRelation953.accessType == "V" ) {
            this.domain.screenIsViewOnly = true;
        } else {
            this.domain.screenIsViewOnly = false;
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
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    navigateToListTab() {
        this.$state.go('app.programtoplanapprovalrelation.programtoplanapprovalrelationlist');
    }

    navigateToPlanApprovalRelTab() {
        this.$state.go('app.programtoplanapprovalrelation.programtoplanapprovalrelationformview');
    }

    //navigation
    prevRecord() {
        let currentRecordIndex = this.domain.originalProgramCodeGridData.indexOf(this.domain.currentSelectedProgramCodeRecord);
        if (this.domain.originalProgramCodeGridData && this.domain.originalProgramCodeGridData.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.domain.currentProgramCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    nextRecord() {
        let currentRecordIndex = this.domain.originalProgramCodeGridData.indexOf(this.domain.currentSelectedProgramCodeRecord);
        if (this.domain.originalProgramCodeGridData && this.domain.originalProgramCodeGridData.length > 1 && currentRecordIndex < this.domain.originalProgramCodeGridData.length - 1) {
            currentRecordIndex++;
            this.domain.currentProgramCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    firstRecord() {
        let currentRecordIndex = this.domain.originalProgramCodeGridData.indexOf(this.domain.currentSelectedProgramCodeRecord);
        if (this.domain.originalProgramCodeGridData && this.domain.originalProgramCodeGridData.length > 1) {
            currentRecordIndex = 0;
            this.domain.currentProgramCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        let currentRecordIndex = this.domain.originalProgramCodeGridData.indexOf(this.domain.currentSelectedProgramCodeRecord);
        if (this.domain.originalProgramCodeGridData && this.domain.originalProgramCodeGridData.length > 1) {
            currentRecordIndex = this.domain.originalProgramCodeGridData.length - 1;
            this.domain.currentProgramCodeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    setRecord() {
        this.domain.currentSelectedProgramCodeRecord = this.domain.originalProgramCodeGridData[this.domain.currentProgramCodeRecordIndex];
        this.Scope.$broadcast('PROGRAM_CODE_RECORD_CHANGED');
    }

    allowNext() {
        let currentRecordIndex = this.domain.originalProgramCodeGridData.indexOf(this.domain.currentSelectedProgramCodeRecord);
        return !this.domain.relationDataEdited && this.domain.originalProgramCodeGridData.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.originalProgramCodeGridData.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.originalProgramCodeGridData.indexOf(this.domain.currentSelectedProgramCodeRecord);
        return !this.domain.relationDataEdited && this.domain.originalProgramCodeGridData.length && currentRecordIndex != -1 && currentRecordIndex;
    }
}
export default ProgramToPlanApprovalRelationController;