// LINT_TAG F1A9AC62AFB05B4FA6470B7ABE94854427C9D47A1BD3B86B6CA934ED8E35B99D
'use strict';

import masterDataController from '../masterData.controller';
import { openWorkOrderFindForm } from './../../common/workOrderFindForm/workOrderFindForm.controller';

class MdManufacturingPlanController extends masterDataController {
    constructor(name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, mdManufacturingPlanDomain, mdManufacturingPlanService, $state, $stateParams, $q, $scope, $timeout);
        this.domain = mdManufacturingPlanDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.scope = $scope;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.mdManufacturingPlanService = mdManufacturingPlanService;
        this.vari = this.dataService.returnLanguage();
        this.operationCodeAccessType = this.userData.menuAccessMap.MDfrmOperation953 ? this.userData.menuAccessMap.MDfrmOperation953.accessType : "N";
        this.routingAccessType = this.userData.menuAccessMap.MDfrmRouting953 ? this.userData.menuAccessMap.MDfrmRouting953.accessType : "N";
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";
        this.hideRoutingTab = this.routingAccessType == "N";

        if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan")) {
            this.domain.clear();
        }

        if (!this.vari) {
            this.initLanguage($timeout);
        }

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        if (this.objectIsEmpty(this.domain.sfeSetup)) {
            this.getSfeSetup();
        }

        if (this.domain.planningTypeList.length == 0) {
            this.loadPlanningTypeList();
        }

        if (this.domain.planningApprovalTypeList.length == 0) {
            this.loadPlanningApprovalTypeList();
        }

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

    loadPlanningTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      'A'
        };
        this.mdManufacturingPlanService.getGPlanningTypeList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            } else {
                if (data.gplanningTypeList) {
                    this.domain.planningTypeList = data.gplanningTypeList.map(item => {
                        if (item.isDefault == 'T') {
                            this.domain.defaultPlanningType = item.planningType;
                        }
                        return item.planningType;
                    });
                    this.domain.planningTypeList.sort();
                }
            }
        });
    }

    loadPlanningApprovalTypeList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "active":       true
        };

        this.mdManufacturingPlanService.getPlanningApprovalTypeList(params).then(data => {
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
            } else {
                if (data.approvalList) {
                    this.domain.planningApprovalTypeList = data.approvalList.map(item => item.planningApprovalType);
                    this.domain.planningApprovalTypeList.sort();
                }
            }
        });
    }

    getSfeSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getSFEPwAdmin(params)
            .then(result => result.data)
            .then(data => {
                this.domain.sfeSetup = data.sfePwAdmin;
            });
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    //navigation
    prevRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            if (currentRecordIndex > 0) {
                currentRecordIndex--;
                this.domain.currentRecordIndex = currentRecordIndex;
                this.setRecord();
            }
        }
    }

    nextRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            if (currentRecordIndex < this.domain.manufacturingPlanListGridDataResult.length - 1) {
                currentRecordIndex++;
                this.domain.currentRecordIndex = currentRecordIndex;
                this.setRecord();
            }
        }
    }

    firstRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = 0;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    lastRecord() {
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length > 1) {
            let currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.length - 1;
            this.domain.currentRecordIndex = currentRecordIndex;
            this.setRecord();
        }
    }

    setRecord() {
        this.domain.currentSelectedRecordOriginalData = this.domain.manufacturingPlanListGridDataResult[this.domain.currentRecordIndex];
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);

        // this.domain.latest = (this.domain.currentSelectedRecord.planRevision == this.domain.currentSelectedRecord.latestPlanRevision) ? true : false;

        this.domain.isScreenReadOnly = this.domain.isScreenReadOnly
        || this.domain.currentSelectedRecord.rStatus == 'I';
        this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
    }

    allowPrev() {
        let currentRecordIndex;
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length && this.domain.currentSelectedRecord) {
            currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            return !this.domain.recordEdited && this.domain.manufacturingPlanListGridDataResult.length && currentRecordIndex != -1 && currentRecordIndex;
        } else {
            return false;
        }
    }

    allowNext() {
        let currentRecordIndex;
        if (this.domain.manufacturingPlanListGridDataResult && this.domain.manufacturingPlanListGridDataResult.length && this.domain.currentSelectedRecord) {
            currentRecordIndex = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
            return !this.domain.recordEdited && this.domain.manufacturingPlanListGridDataResult.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.manufacturingPlanListGridDataResult.length - 1;
        } else {
            return false;
        }
    }

    cancelChanges() {
        this.domain.clearFlags();
        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
        this.scope.$broadcast('CANCEL_MANUFACTURING_PLAN_RECORD_CHANGES');
    }

    addNewRecord() {
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
        this.domain.summeryChanges = [];
        this.getNewManufacturingPlanRecord();
        this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
        this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview');
    }

    getNewManufacturingPlanRecord() {
        this.domain.currentSelectedRecord = {
            "businessUnit":         this.userData.businessUnit,
            "rStatus":              'A',
            "planRevision":         '1',
            "planApprovalStatus":   'NEW',
            "priorPlanOnHold":      'T',
            "priorPlanOnHoldValue": true,
            "planningType":         this.domain.defaultPlanningType,
            "mrpRouteRev":          "NEW"

        };
    }

    saveChanges() {
        if (!this.domain.currentSelectedRecord.partNumber) {
            this.showWarningMessage('PARTNUM_REQUIRED', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else if (!this.domain.currentSelectedRecord.partRevision) {
            this.showWarningMessage('PARTREV_REQUIRED', this.enums.MESSAGE_DIALOG_BOX.OK);
        } else {
            this.scope.$broadcast('SAVE_MANUFACTURING_PLAN_RECORD_CHANGES');
        }
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteOrReactivateManufacturingPlan('I');
            }
        });
    }

    deleteOrReactivateManufacturingPlan(rStatus) {
        let params = {
            "manufacturingPlan": {
                ...this.domain.currentSelectedRecord,
                "rStatus": rStatus
            },
            "activateOrInactivate": true,
            "businessUnit":         this.domain.currentSelectedRecord.businessUnit
        };
        this.mdManufacturingPlanService.saveUpdateManufacturingPlan(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.removeFromGrid();
            }
        });
    }

    removeFromGrid() {
        let index = this.domain.manufacturingPlanListGridData.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        if (index != -1) {
            this.domain.manufacturingPlanListGridData.splice(index, 1);
        }

        index = this.domain.manufacturingPlanListGridDataResult.findIndex(item => item.gManufacturingPlanPk == this.domain.currentSelectedRecord.gManufacturingPlanPk);
        if (index != -1) {
            this.domain.manufacturingPlanListGridDataResult.splice(index, 1);
            if (index == this.domain.manufacturingPlanListGridDataResult.length) {
                index = this.domain.manufacturingPlanListGridDataResult.length == 0 ? -1 : 0;
            }
        }

        this.domain.currentRecordIndex = index;
        this.setRecord();
    }

    disabledCancelPlanRivision() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'
        || !this.domain.currentSelectedRecord.planNumber || this.domain.currentSelectedRecord.planNumber == 0
        || this.domain.currentSelectedRecord.planRevision != this.domain.currentSelectedRecord.latestPlanRevision
        || this.objectIsEmpty(this.domain.sfeSetup) || this.domain.sfeSetup.alwEditMfgPlan == 'F' || ( !!this.domain.currentSelectedRecord.planRevision && this.domain.currentSelectedRecord.planRevision == 1 );
    }

    disabledPriorReleasedPlan() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord) || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'
        || !this.domain.currentSelectedRecord.planNumber || this.domain.currentSelectedRecord.planNumber == 0
        || this.domain.currentSelectedRecord.planRevision < 2 || this.domain.currentSelectedRecord.priorPlanOnHoldValue === 'T'
        || this.domain.currentSelectedRecord.planRevision != this.domain.currentSelectedRecord.latestPlanRevision
        || this.objectIsEmpty(this.domain.sfeSetup) || this.domain.sfeSetup.alwPriorRlsPlan == 'F';
    }

    disabledPriorReleasedPlanCheckbox() {
        return this.objectIsEmpty(this.domain.currentSelectedRecord)
            || this.domain.currentSelectedRecord.planRevision < 2 || this.domain.currentSelectedRecord.planApprovalStatus == 'APPROVED'
            || this.objectIsEmpty(this.domain.sfeSetup) || this.domain.sfeSetup.alwRmvHold == 'F' || this.domain.currentSelectedRecord.planRevision != this.domain.currentSelectedRecord.latestPlanRevision
            || this.$state.current.name != 'app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview';
    }

    canUpdatePlan() {
        return (!this.objectIsEmpty(this.domain.sfeSetup)
            && this.domain.sfeSetup.alwEditMfgPlan == 'T'
            && (!this.objectIsEmpty(this.domain.currentSelectedRecord))
            && this.domain.currentSelectedRecord.planRevision == this.domain.currentSelectedRecord.latestPlanRevision
            && this.domain.currentSelectedRecord.planApprovalStatus == "APPROVED"
            && this.planAccessType == 'E'
        );
    }

    updatePlanClick() {
        this.messageDialogBoxService.show(this.getVariMessage("YOU_ARE_ABOUT_TO_INCREMENT_THE_PLAN_REVISION_AND_CHANGE_THE_PLAN_APPROVAL_STATUS_TO_NEW_DO_YOU_WISH_TO_CONTINUE"),
            this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.updatePlanRevision().then(()=>{
                    this.$state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview');
                });
            }
        });
    }

    updatePlanRevision() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.updateManufacturingPlanForMfg(params)
            .then(result => result.data)
            .then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    data.manufacturingPlan.priorPlanOnHoldValue = data.manufacturingPlan.priorPlanOnHold === 'T' ? true : false;
                    this.domain.currentSelectedRecordOriginalData = data.manufacturingPlan;
                    this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                    let previousPlanIndex = this.domain.manufacturingPlanListGridData.findIndex(row => row.planNumber == this.domain.currentSelectedRecord.planNumber);
                    if (previousPlanIndex != -1) {
                        this.domain.manufacturingPlanListGridData.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                        this.domain.manufacturingPlanListGridDataResult.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                    } else {
                        this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                        this.domain.manufacturingPlanListGridDataResult.push(this.domain.currentSelectedRecord);
                    }
                    this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
                }
            });
    }

    cancelPlanRevision() {
        this.showWarningMessage('CANCEL_PLAN_REVISION_WARNING_MESSAGE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                let params = {
                    "manufacturingPlan": this.domain.currentSelectedRecord,
                    "businessUnit":      this.userData.businessUnit
                };

                this.mdManufacturingPlanService.cancelManufacturingPlanRevision(params).then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.workOrderList) {
                            let message = this.getVariMessage('ROUTE_FROM_PRIOR_PLAN_REVISION_APPLIED_WO').replace('%1%', data.workOrderList.join(', '));
                            this.showWarningMessage(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        }
                        this.domain.currentSelectedRecordOriginalData = data.manufacturingPlan;
                        this.domain.currentSelectedRecord = angular.copy(this.domain.currentSelectedRecordOriginalData);
                        let previousPlanIndex = this.domain.manufacturingPlanListGridData.findIndex(row => row.planNumber == this.domain.currentSelectedRecord.planNumber);
                        if (previousPlanIndex != -1) {
                            this.domain.manufacturingPlanListGridData.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                            this.domain.manufacturingPlanListGridDataResult.splice(previousPlanIndex, 1, this.domain.currentSelectedRecord);
                        } else {
                            this.domain.manufacturingPlanListGridData.push(this.domain.currentSelectedRecord);
                            this.domain.manufacturingPlanListGridDataResult.push(this.domain.currentSelectedRecord);
                        }
                        this.scope.$broadcast('MANUFACTURING_PLAN_RECORD_CHANGED');
                    }
                });
            }
        });
    }

    applyPriorReleasedPlan() {
        this.showWarningMessage("APPLY_PRIOR_RELEASED_PLAN_WARNING_MESSAGE", this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.openWorkOrderFindForm();
            }
        });
    }

    selectWorkOrderFind(selectedRows) {
        angular.element('WorkOrderFind').modal('hide');
        let workOrders = [];
        if (selectedRows != null && selectedRows.length > 0) {
            workOrders = selectedRows.map(item => item.workOrder);
            let params = {
                "manufacturingPlan": this.domain.currentSelectedRecord,
                "businessUnit":      this.userData.businessUnit,
                "workOrders":        workOrders
            };

            this.mdManufacturingPlanService.applyPriorReleasedManufacturingPlan(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            });
        } else {
            this.showWarningMessage(this.vari[0].SELECT_VALID_WORK_ORDERS, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    openWorkOrderFindForm() {
        let params = {
            "planNumber":   this.domain.currentSelectedRecord.planNumber,
            "planRevision": this.domain.currentSelectedRecord.planRevision,
            "businessUnit": this.userData.businessUnit
        };
        if (params.planNumber && params.planRevision && params.businessUnit) {
            this.dataService.getManufacturingPlanRouteCode(params).then(data=> {
                console.log(data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (!data.data) {
                        data.data = {};
                    }
                    let routingData = data.data;
                    let findForm = {
                        "partNumber":          this.domain.currentSelectedRecord.partNumber,
                        "disablePartNumber":   true,
                        "partRevision":        this.domain.currentSelectedRecord.partRevision,
                        "disablePartRevision": true,
                        "alternate":           this.domain.currentSelectedRecord.alternate,
                        // "templateRouteCodeUsed": routingData.gRouteCode ? routingData.gRouteCode.routeCode : null,
                        // "disableRouteCodeUsed":  true
                    };
                    openWorkOrderFindForm(this, null, null, null, true, findForm, true);
                    angular.element('#WorkOrderFind').modal('show');
                }
            });
        }
    }

    recordChanged() {
        this.domain.recordEdited = true;
    }

    isRecordChanged() {
        return this.domain.recordEdited;
    }

    openAuditHistory() {
        this.scope.$broadcast('GET_MANUFACTURING_PLAN_AUDITS');
    }

    // Added not to change tabs but to warn user on create new who are trying to go to a differnt tab that they need to save first
    tabChange() {
        if (this.domain.newRecord == true) {
            let warningMessage = this.vari[0].SAVE_DATA_WARNING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadManufacturingPlanReport() {
        if (this.validateRequestData()) {
            let { form, allowPrint } = this.constructDownloadForm('ManufacturingPlanReport');
            if (allowPrint) {
                form.submit();
            }
            document.body.removeChild(form);
        }
        return;
    }

    validateRequestData() {
        let isValid = true;
        if (!this.userData.businessUnit) {
            isValid = false;
        }
        return isValid;
    }

    constructDownloadForm(reportType) {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + "gd/get" + reportType;
        var form = document.createElement("form");
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        let allowPrint = this.addFieldsToDownloadForm(form);

        document.body.appendChild(form);

        return {
            form,
            allowPrint
        };
    }

    addFieldsToDownloadForm(form) {
        let params = this.prepParamsForReport();

        Object.keys(params).forEach(function (key) {
            var value = params[key];

            var hiddenField = document.createElement("input");
            hiddenField.setAttribute("type", "hidden");
            hiddenField.setAttribute("name", key);
            hiddenField.setAttribute("value", value);

            form.appendChild(hiddenField);
        });
        return params && params.planNumber && params.planRevision;
    }

    prepParamsForReport() {
        let params = {
            'planNumber':   this.domain.currentSelectedRecord.planNumber,
            'planRevision': this.domain.currentSelectedRecord.planRevision,
            'businessUnit': this.userData.businessUnit
        };
        return params;
    }

    isPlanTabActive() {
        return this.$state.current.name === "app.masterdata.mdmanufacturingplan.mdmanufacturingplanformview";
    }
}

export default MdManufacturingPlanController;
