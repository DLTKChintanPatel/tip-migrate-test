// LINT_TAG 982DD9725976DC24811B6BFD541F070372F5F91B43922CDCB1F22875A3C7A82E
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
//import GridController from '../../../grid/grid.controller';

class DMTaskPlanTemplateController extends ComponentController {
    constructor(name, dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = dmTaskPlanTemplateDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.dmTaskPlanTemplateService = dmTaskPlanTemplateService;
        this.vari = this.dataService.returnLanguage();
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
        if (this.userData.menuAccessMap["DMfrmGTaskPlanTemplates657"].accessType == 'E') {
            this.domain.screenReadOnly = false;
        }

    }

    prevRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentUpperGridResults && this.domain.currentUpperGridResults.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentUpperGridResults && this.domain.currentUpperGridResults.length > 1 && this.domain.currentRecordIndex < this.domain.currentUpperGridResults.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.currentUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentUpperGridResults && this.domain.currentUpperGridResults.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.currentUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.checkNavigationValidity()) return;

        if (this.domain.currentUpperGridResults && this.domain.currentUpperGridResults.length > 1) {
            this.domain.currentRecordIndex = this.domain.currentUpperGridResults.length - 1;
            this.setRecord(this.domain.currentUpperGridResults[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.segmentScope.$broadcast('DM_TASK_TEMPLATE_UPPER_RECORD_CHANGED');
    }

    canAdd() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && !this.domain.relationRecordEdited;
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canReactivate() {
        return !this.domain.screenReadOnly && !this.objectIsEmpty(this.domain.currentSelectedRecord) && !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return !this.domain.screenReadOnly && this.domain.recordEdited;
    }

    allowNext() {
        return !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentUpperGridResults.length && this.domain.currentRecordIndex != this.domain.currentUpperGridResults.length - 1;
    }

    allowPrev() {
        return !this.domain.recordEdited && !this.domain.relationRecordEdited && this.domain.currentUpperGridResults.length && this.domain.currentRecordIndex;
    }


    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_REC_YES_NO'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    reactivateSelectedRecord() {
        this.deleteSelectedRecord(true);
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            taskTemplate: {
                ...this.domain.currentSelectedRecord,
                appliesToDM: this.domain.currentSelectedRecord.appliesToDM ? 'T' : 'F',
                rstatus: reactivate ? 'A' : 'I',
            },
            isNew: false,
            businessUnit: this.userData.businessUnit,
        };

        this.dmTaskPlanTemplateService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        this.domain.currentUpperGridResults.splice(this.domain.currentRecordIndex, 1);
        this.domain.originalGridData = this.domain.originalGridData.filter(record => !angular.equals(record, this.domain.currentSelectedRecord));
        if (this.domain.currentUpperGridResults.length == 0) {
            this.domain.currentRecordIndex = 0;
            this.domain.currentSelectedRecord = null;
        } else if (this.domain.currentRecordIndex == this.domain.currentUpperGridResults.length) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.currentUpperGridResults[this.domain.currentRecordIndex]);
        } else {
            this.setRecord(this.domain.currentUpperGridResults[this.domain.currentRecordIndex]);
        }
        this.segmentScope.$broadcast('DELETE_DM_TASK_TEMPLATE_UPPER_RECORD');
    }

    createNewChLetterType() {
        this.domain.newRecord = true;
        this.$state.go('app.dmtaskplantemplate.dmtaskplantemplateresult');
        this.segmentScope.$broadcast('CREATE_DM_TASK_TEMPLATE_UPPER_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_DM_TASK_TEMPLATE_UPPER_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.relationRecordEdited = false;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_DM_TASK_TEMPLATE_UPPER_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }
    checkNavigationValidity() {
        if (this.domain.recordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
        angular.element('#warningChLetterType').modal('show');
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
                    this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    angular.element('#warningDepartment').modal('show');
                }
                doLogout = false;

                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }
}
export default DMTaskPlanTemplateController;
