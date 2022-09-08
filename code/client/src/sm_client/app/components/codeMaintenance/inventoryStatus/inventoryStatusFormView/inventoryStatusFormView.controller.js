// LINT_TAG 1EB555738739AD7C8773D6CCF811A5982806D253C442D5BE6DA481414C4E881E
'use strict';
import $log from 'hlog';
import InventoryStatusController from '../inventoryStatus.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class InventoryStatusFormViewController extends InventoryStatusController {
    constructor(inventorystatusFormViewService, dataService, $state, inventoryStatusDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("inventoryStatusFormView", inventorystatusFormViewService, dataService, $state, inventoryStatusDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.inventorystatusFormViewService = inventorystatusFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.timeout = $timeout;
        this.domain = inventoryStatusDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        let self = this;

        this.newInventoryStatusRecord = {
            "revisedBy":    this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        if (this.domain.newRecord) {
            this.domain.formMode = this.enums.FROM_MODE_NEW;
            this.disabledState = {
                "inventoryStatus":     false,
                "inventoryStatusDesc": false,
            };
            this.changeRecordTo(this.newInventoryStatusRecord);
            self.setFormNewMode();
        } else {
            this.disabledState = {
                "inventoryStatus":     true,
                "inventoryStatusDesc": false,
            };
            self.setFormBrowseMode();
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('CREATE_INVENTORY_STATUS_RECORD', function (event, arg) {
            self.setFormNewMode();
            self.setInventoryCheckBoxToBoolean();
        });

        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        //Record Navigated
        $scope.$on('INVENTORY_STATUS_RECORD_CHANGED', function (event, arg) {
            self.setFormBrowseMode();
        });

        $scope.$on('INVENTORY_STATUS_CANCEL', function (event, arg) {
            self.cancelEditChanges();
        });

        $scope.$on('SAVE_INVENTORY_STATUS_CHANGES', (event) => {
            self.saveData();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "inventoryStatusFormView tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );
    }

    getCheckBoxValue(value) {
        if (value === 'T') return true;
        else return false;
    }

    setFormBrowseMode() {
        let record = this.domain.currentSelectedRecord;
        this.disabledState.inventoryStatus = true;

        let calculateReadOnly = this.readOnly
            || record == null || record == {}
            || this.domain.currentRecordIndex == -1
            || record.rstatus == 'I'
            || record.businessUnit != this.userData.businessUnit;

        this.disabledState.inventoryStatusDesc = calculateReadOnly;

        this.disabledState.businessUnit = true;

        if (record == null) record = {};

        this.timeout(() => {
            this.record = angular.copy(record);
            this.setInventoryCheckBoxToBoolean();
            this.domain.setBrowseModeBtnState();
        }, 0);
    }

    setInventoryCheckBoxToBoolean() {
        if (this.domain.newRecord) {
            this.domain.formMode = this.enums.FROM_MODE_NEW;
            this.inActive = false;
            this.preReleaseState = false;
            this.preventCheckIn = false;
            this.preventCheckOut = false;
            this.defaultForNew = false;
            this.dfltOpnCntnrTransVal = true;
            this.alwTransAllocLabWorkOnly = false;
            this.defaultForTraceConfig = false;
            this.preventUseExpiredMaterial = false;
        } else {
            this.inActive = this.getCheckBoxValue(this.record.inActive);
            this.preReleaseState = this.getCheckBoxValue(this.record.preReleaseState);
            this.preventCheckIn = this.getCheckBoxValue(this.record.preventCheckIn);
            this.preventCheckOut = this.getCheckBoxValue(this.record.preventCheckOut);
            this.defaultForNew = this.getCheckBoxValue(this.record.defaultForNew);
            this.dfltOpnCntnrTransVal = this.getCheckBoxValue(this.record.dfltOpnCntnrTransVal);
            this.alwTransAllocLabWorkOnly = this.getCheckBoxValue(this.record.alwTransAllocLabWorkOnly);
            this.defaultForTraceConfig = this.getCheckBoxValue(this.record.defaultForTraceConfig);
            this.preventUseExpiredMaterial = this.getCheckBoxValue(this.record.preventUseExpiredMaterial);
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            this.setInventoryCheckBoxToBoolean();
        }, 0);
    }

    setFormNewMode() {
        //Update model
        this.timeout(() => {
            this.record = {
                "title":                     '',
                "status":                    'INV',
                "desc":                      '',
                "businessUnit":              this.userData.businessUnit,
                "revisedBy":                 this.userData.loginId,
                "revisedAt":                 '',
                "defaultForNew":             'F',
                "preventCheckOut":           'F',
                "preventCheckIn":            'F',
                "preReleaseState":           'F',
                "dfltOpnCntnrTransVal":      'T',
                "inActive":                  'F',
                "rStatus":                   "A",
                "alwTransAllocLabWorkOnly":  "F",
                'defaultForTraceConfig':     'F',
                'preventUseExpiredMaterial': 'F'
            };

            this.disabledState = {
                "inventoryStatus":     false,
                "inventoryStatusDesc": false,
            };
        }, 0);
    }

    cleanup(eventType, event) {
        switch (eventType) {
            case "stateChange":
                if (this.domain.formMode == this.enums.FROM_MODE_EDIT ||
                    this.domain.formMode == this.enums.FROM_MODE_NEW) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    super.cleanup();
                }
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
    }

    valueChanged() {
        this.domain.formMode = this.enums.FROM_MODE_EDIT;
        this.domain.setEditModeBtnState();
    }

    cancelEditChanges() {
        this.domain.formMode = this.enums.FROM_MODE_BROWSE;
        this.setFormBrowseMode();
    }

    validationCheck() {
        if (!this.record.title) {
            let warningMessage = this.vari[0].PLEASE_ENTER_INVENTORY_STATUS_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }
        if (!this.record.desc) {
            let warningMessage = this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return true;
        }

        return false;
    }

    clearDomainFlags() {
        this.domain.newRecord = false;
        this.domain.Accept = true;
        this.domain.Cancel = true;
    }

    changeInventoryCheckboxFromBoolean() {
        this.record.inActive = this.inActive ? 'T' : 'F';
        this.record.preReleaseState = this.preReleaseState ? 'T' : 'F';
        this.record.preventCheckIn = this.preventCheckIn ? 'T' : 'F';
        this.record.preventCheckOut = this.preventCheckOut ? 'T' : 'F';
        this.record.defaultForNew = this.defaultForNew ? 'T' : 'F';
        this.record.dfltOpnCntnrTransVal = this.dfltOpnCntnrTransVal ? 'T' : 'F';
        this.record.alwTransAllocLabWorkOnly = this.alwTransAllocLabWorkOnly ? 'T' : 'F';
        this.record.defaultForTraceConfig = this.defaultForTraceConfig ? 'T' : 'F';
        this.record.preventUseExpiredMaterial = this.preventUseExpiredMaterial ? 'T' : 'F';
        this.record.rStatus = 'A';
        this.record.revisedAt = "";
    }

    saveData(reactiveWhenDuplicate = false) {
        if (this.validationCheck()) {
            return;
        }
        this.changeInventoryCheckboxFromBoolean();
        let params = {
            ...this.record,
            "active":                this.newRecord ? "A" : this.record.active,
            "reactiveWhenDuplicate": reactiveWhenDuplicate ? 'T' : 'F'
        };
        delete params.authoredAt;
        delete params.revisedAt;
        if (this.domain.newRecord) {
            this.inventorystatusFormViewService.createInventoryStatus(params).then(response => {
                let self = this;
                if (response.message) {
                    let message = response.message;
                    if (message == 'REACTIVATE_CONFIRMATION_MESSAGE') {
                        message = this.getVariMessage('REACTIVATE_CONFIRMATION_MESSAGE');
                        message = message.replace('%1%', this.getVariMessage('INVENTORY_STATUS'));
                        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.saveData(true);
                            }
                        });
                    } else {
                        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else if (response.tcmInventoryStatus) {
                    this.domain.formMode = this.enums.FROM_MODE_BROWSE;
                    let inventoryStatusRecord = response.tcmInventoryStatus;
                    if (inventoryStatusRecord.defaultForNew === "T") {
                        self.domain.originalGridData.forEach(record => {
                            if (inventoryStatusRecord.status == record.status && inventoryStatusRecord.title != record.title) {
                                record.defaultForNew = "F";
                            }
                        });
                    }
                    if (inventoryStatusRecord.defaultForTraceConfig === "T") {
                        this.updateDefaultTraceConfigRecord(inventoryStatusRecord);
                    }
                    inventoryStatusRecord.revisedAt = self.dateToFrmtDateDetailed(inventoryStatusRecord.authoredAt);
                    inventoryStatusRecord.revisedBy = inventoryStatusRecord.author;
                    inventoryStatusRecord.desc = inventoryStatusRecord.description;
                    self.domain.originalGridData.push(inventoryStatusRecord);
                    self.domain.currentSelectedRecord = inventoryStatusRecord;
                    self.domain.visibleItems.push(inventoryStatusRecord);
                    this.domain.currentRecordIndex = self.domain.visibleItems.length - 1;
                    this.domain.newRecord = false;
                    self.changeRecordTo(inventoryStatusRecord);
                    this.setFormBrowseMode();
                }
            });
        } else {
            this.inventorystatusFormViewService.updateInventoryStatus(params).then(response => {
                let self = this;
                if (response.message) {
                    let message = response.message;
                    let warningMessage = this.vari[0].DUPLICATE_RECORD;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else if (response.tcmInventoryStatus) {
                    this.domain.formMode = this.enums.FROM_MODE_BROWSE;
                    let inventoryStatusRecord = response.tcmInventoryStatus;
                    if (inventoryStatusRecord.defaultForNew === "T") {
                        self.domain.originalGridData.forEach(record => {
                            if (inventoryStatusRecord.status == record.status && inventoryStatusRecord.title != record.title) {
                                record.defaultForNew = "F";
                            }
                        });
                    }
                    if (inventoryStatusRecord.defaultForTraceConfig === "T") {
                        this.updateDefaultTraceConfigRecord(inventoryStatusRecord);
                    }
                    inventoryStatusRecord.revisedAt = self.dateToFrmtDateDetailed(inventoryStatusRecord.authoredAt);
                    inventoryStatusRecord.revisedBy = inventoryStatusRecord.author;
                    inventoryStatusRecord.desc = inventoryStatusRecord.description;
                    let originalrRecordTobeUpdateIndex = self.domain.originalGridData.findIndex(item => item.tcmInvStatPk == response.tcmInventoryStatus.tcmInvStatPk);
                    let visibleItemsIndex = self.domain.visibleItems.findIndex(item => item.tcmInvStatPk == response.tcmInventoryStatus.tcmInvStatPk);
                    self.domain.originalGridData[originalrRecordTobeUpdateIndex] = inventoryStatusRecord;
                    self.domain.visibleItems[visibleItemsIndex] = inventoryStatusRecord;
                    self.domain.currentSelectedRecord = inventoryStatusRecord;
                    self.changeRecordTo(inventoryStatusRecord);
                    this.setFormBrowseMode();
                }
            });
        }
    }

    outStatusChanged () {
        this.valueChanged();
        this.updateDefaultForTraceConfigValue();
    }

    preventCheckOutValueChanged () {
        this.valueChanged();
        this.updateDefaultForTraceConfigValue();
    }

    updateDefaultForTraceConfigValue() {
        if (this.isDefaultForTraceDisable()) {
            this.defaultForTraceConfig = false;
        }
    }

    updateDefaultTraceConfigRecord(inventoryStatusRecord) {
        this.domain.originalGridData.forEach(record => {
            if (inventoryStatusRecord.title !== record.title) {
                record.defaultForTraceConfig = "F";
            }
        });
    }

    isDefaultForTraceDisable() {
        return this.disabledState.inventoryStatusDesc  || (this.record && (this.record.status !== "OUT" || this.preventCheckOut));
    }
}

export default InventoryStatusFormViewController;
