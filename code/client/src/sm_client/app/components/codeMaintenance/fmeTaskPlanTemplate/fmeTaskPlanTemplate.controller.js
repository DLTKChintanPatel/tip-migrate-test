// LINT_TAG BAA26C5553AC0FA2BF699BDA0AEE0BE31600B932DF58C5ABE6C43E27F5EDC118
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
//import GridController from '../../../grid/grid.controller';

class FMETaskPlanTemplateController extends ComponentController {
    constructor(name, fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = fmeTaskPlanTemplateDomain;
        this.Scope = $scope.vm;
        this.segmentScope = $scope;
        this.dataService = dataService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.fmeTaskPlanTemplateService = fmeTaskPlanTemplateService;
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

        if ($stateParams && $stateParams.module != this.domain.fromModule) {
            this.domain.clear();
            this.domain.fromModule = $stateParams.module;
            this.domain.screenReadOnly = ($stateParams.accessType != 'E');
            this.setDefaultFieldValues();
        }
    }

    setDefaultFieldValues() {
        if (this.domain.fromModule == 'FME') {
            this.domain.queryData.appliesToFME = true;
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
        this.segmentScope.$broadcast('FME_TASK_TEMPLATE_UPPER_RECORD_CHANGED');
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
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    showWarningMessage(message) {
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    reactivateSelectedRecord() {
        this.messageDialogBoxService.show(this.getVariMessage('REACTIVATE_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord(true);
            }
        });
    }

    deleteSelectedRecord(reactivate = false) {
        let params = {
            "taskTemplate": {
                ...this.domain.currentSelectedRecord,
                "appliesToFME": this.domain.currentSelectedRecord.appliesToFME ? 'T' : 'F',
                "rstatus":      reactivate ? 'A' : 'I',
            },
            "isNew":        false,
            "businessUnit": this.userData.businessUnit,
        };

        this.fmeTaskPlanTemplateService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
        this.segmentScope.$broadcast('DELETE_FME_TASK_TEMPLATE_UPPER_RECORD');
    }

    createNewChLetterType() {
        this.domain.newRecord = true;
        this.$state.go('app.fmetaskplantemplate.fmetaskplantemplateresult');
        this.segmentScope.$broadcast('CREATE_FME_TASK_TEMPLATE_UPPER_RECORD');
    }

    cancelChanges() {
        this.clearDomainFlags();
        this.segmentScope.$broadcast('CANCEL_FME_TASK_TEMPLATE_UPPER_CHANGES');
    }

    clearDomainFlags() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.relationRecordEdited = false;
    }

    saveChanges() {
        this.segmentScope.$broadcast('SAVE_FME_TASK_TEMPLATE_UPPER_CHANGES');
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }
    checkNavigationValidity() {
        if (this.domain.recordEdited || this.domain.relationRecordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        if (this.name != 'fmeTaskPlanTemplate') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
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
export default FMETaskPlanTemplateController;
