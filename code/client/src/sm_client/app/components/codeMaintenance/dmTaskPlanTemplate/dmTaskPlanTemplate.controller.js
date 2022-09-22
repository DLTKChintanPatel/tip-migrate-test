// LINT_TAG 6726164C987E5682E78799B975619F075E7E0FD31355348E405E301B751FFC53
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import ComponentController from '../../components.controller';
//import GridController from '../../../grid/grid.controller';

class DMTaskPlanTemplateController extends ComponentController {
    constructor(name, dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope, dmTaskPlanTemplateDomain);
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

        if ($stateParams && $stateParams.module != this.domain.fromModule) {
            this.domain.clear();
            this.domain.fromModule = $stateParams.module;
            this.domain.screenReadOnly = ($stateParams.accessType != 'E');
            this.setDefaultFieldValues();
        }

        this.validateAccess();
    }

    setDefaultFieldValues() {
        if (this.domain.fromModule == 'DM') {
            this.domain.queryData.appliesToDM = true;
        } else if (this.domain.fromModule == 'APQ') {
            this.domain.queryData.appliesToAPQ = true;
        } else if (this.domain.fromModule == 'CM') {
            this.domain.queryData.appliesToCM = true;
        }
    }

    validateAccess() {
        if (this.domain.fromModule == 'DM') {
            this.validateUnAuthorizedAccess("DMfrmGTaskPlanTemplates657");
        } else if (this.domain.fromModule == 'APQ') {
            this.validateUnAuthorizedAccess('APQfrmApqTaskPlanTemplates1079');
        } else if (this.domain.fromModule == 'CM') {
            this.validateUnAuthorizedAccess('CMfrmCmTaskPlanTemplate1134');
        } else {
            this.validateUnAuthorizedAccessForMultipleMenuItems([ 'DMfrmGTaskPlanTemplates657', 'APQfrmApqTaskPlanTemplates1079', 'CMfrmCmTaskPlanTemplate1134' ]);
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
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteSelectedRecord();
            }
        });
    }

    showWarningMessage(message) {
        message = this.getVariMessage(message);
        message = message.replace("%1%", this.vari[0].TASK_PLAN_TEMPLATE);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].TASK_PLAN_TEMPLATE);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivateSelectedRecord();
                }
            });
    }

    reactivateSelectedRecord() {
        this.deleteSelectedRecord(true);
    }

    deleteSelectedRecord(reactivate) {
        let params = {
            "taskTemplate": {
                ...this.domain.currentSelectedRecord,
                "appliesToDM":  this.domain.currentSelectedRecord.appliesToDM ? 'T' : 'F',
                "appliesToAPQ": this.domain.currentSelectedRecord.appliesToAPQ ? 'T' : 'F',
                "appliesToCM":  this.domain.currentSelectedRecord.appliesToCM ? 'T' : 'F',
                "rstatus":      reactivate ? 'A' : 'I',
            },
            "isNew":          false,
            "businessUnit":   this.userData.businessUnit,
            "isReactivating": reactivate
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
        if (this.domain.recordEdited || this.domain.relationRecordEdited) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    openSaveCancelWarningModal() {
        if (this.name != 'dmTaskPlanTemplate') {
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
                } else if (!super.getGoingToState().includes('app.dmtaskplantemplate')) {
                    this.domain.clear();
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
export default DMTaskPlanTemplateController;
