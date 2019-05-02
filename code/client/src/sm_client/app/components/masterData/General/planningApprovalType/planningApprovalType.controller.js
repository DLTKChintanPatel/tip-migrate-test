// LINT_TAG 5D339AB35C243753D5B4AE6C3E7B1CB1D2A244A9B5684BC1E4A5FBBDB592B649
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

        if ( this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType == "V" || !this.userData.menuAccessMap.MDfrmPlanningApprovalType953.accessType ) {
            this.domain.screenIsViewOnly = true;
        }
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    navigateToListTab() {
        this.$state.go('app.planningapprovaltype.planningapprovaltypelist');
    }

    navigateToApprovalTypeTab() {
        this.$state.go('app.planningapprovaltype.planningapprovaltypeformview');
    }
    
    //navigation
    prevRecord() {
        if (this.domain.originalApprovalTypeGridData && this.domain.originalApprovalTypeGridData.length > 1) {
            let currentRecordIndex = this.domain.originalApprovalTypeGridData.indexOf(this.domain.currentSelectedApprovalTypeRecord);
            if(currentRecordIndex>0)
            {
                currentRecordIndex--;
                this.domain.currentApprovalTypeRecordIndex = currentRecordIndex;
                this.setRecord();
            }
            
        }
    }

    nextRecord() {
        if (this.domain.originalApprovalTypeGridData && this.domain.originalApprovalTypeGridData.length > 1) {
            let currentRecordIndex = this.domain.originalApprovalTypeGridData.indexOf(this.domain.currentSelectedApprovalTypeRecord);
            if(currentRecordIndex < this.domain.originalApprovalTypeGridData.length - 1)
            {
                currentRecordIndex++;
                this.domain.currentApprovalTypeRecordIndex = currentRecordIndex;
                this.setRecord();
            }
        }
    }

    firstRecord() {
        if (this.domain.originalApprovalTypeGridData && this.domain.originalApprovalTypeGridData.length > 1) {
            let currentRecordIndex = 0;
            this.domain.currentApprovalTypeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        if (this.domain.originalApprovalTypeGridData && this.domain.originalApprovalTypeGridData.length > 1) {
            let currentRecordIndex = this.domain.originalApprovalTypeGridData.length - 1;
            this.domain.currentApprovalTypeRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }
    
    setRecord() {
        this.domain.currentSelectedApprovalTypeRecord = this.domain.originalApprovalTypeGridData[this.domain.currentApprovalTypeRecordIndex];
        this.Scope.$broadcast('APPROVAL_TYPE_RECORD_CHANGES');
    }

    allowNext() {
        let currentRecordIndex = this.domain.originalApprovalTypeGridData.indexOf(this.domain.currentSelectedApprovalTypeRecord);
        return !this.domain.relationDataEdited && this.domain.originalApprovalTypeGridData.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.originalApprovalTypeGridData.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.originalApprovalTypeGridData.indexOf(this.domain.currentSelectedApprovalTypeRecord);
        return !this.domain.relationDataEdited && this.domain.originalApprovalTypeGridData.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    clearFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
    }

    saveChanges() {
        this.Scope.$broadcast('SAVE_APPROVAL_TYPE_RECORD_CHANGES');
    }
    
    createNewPlanningApprovalType() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        console.log(this.domain.newRecord);
        this.Scope.$broadcast('APPROVAL_TYPE_RECORD_CHANGES');
        this.$state.go('app.planningapprovaltype.planningapprovaltypeformview');
    }


}
export default PlanningApprovalTypeController;