// LINT_TAG 9C2FA760358884138A2793D1C40B8E568D0247BA1F2143F264A8F8D05844CC0D
'use strict';

import ComponentController from '../../../../components.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openConsumableInventoryFindForm } from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm.controller';
import { getGridInstance } from './../../../../grid/grid.controller';

class ConsumableTransactionController extends ComponentController {
    constructor(name, dataService, consumableTransactionDomain, consumableTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.scope = $scope;
        this.timeout = $timeout;
        this.dataService = dataService;
        this.domain = consumableTransactionDomain;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.consumableTransactionService = consumableTransactionService;
        this.domain.stateChanging = false;
        this.getGtType();

        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            let doLogout = this.cleanup("tip:logout");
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

    getEditAccess() {
        return this.userData.menuAccessMap.GTfrmConsumableTransaction231.accessType === 'E' && this.userData.businessUnitObj.buIsMasterBu === 'F';
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    getGtType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.consumableTransactionService.getGtType(params).then(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    requestEmployeeChanged() {
        this.domain.requestingEmployee = {};
        this.domain.invalidPassword = true;
        this.domain.header = {
            ...this.domain.header,
            "firstName": '',
            "lastName":  '',
            "deptNum":   '',
            "workShift": ''
        };
    }

    openLoginIdFindForm() {
        angular.element("#loginIdQuery").modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        if (selectedRows) {
            this.domain.header = {
                ...selectedRows[0]
            };
            this.getRequestEmployee();
        }
        angular.element("#loginIdQuery").modal('hide');
    }

    getCurrentLoggedInUserData() {
        if (this.objectIsEmpty(this.domain.currentUserData)) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };
            this.consumableTransactionService.getLoginIdList(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.currentUserData = data.loginIdList[0];
                    this.domain.header = {
                        ...this.domain.currentUserData
                    };
                    this.domain.requestingEmployee = angular.copy(this.domain.currentUserData);
                }
            });
        }
    }

    getRequestEmployee() {
        if (this.domain.header.loginId) {
            if (this.domain.stateChanging) {
                return;
            } else if (this.domain.requestingEmployee.loginId == this.domain.header.loginId) {
                this.domain.header = {
                    ...this.domain.requestingEmployee
                };
                if (this.domain.invalidPassword) {
                    this.promptForPassword();
                }
            } else {
                let params = {
                    "loginId":      this.domain.header.loginId,
                    "businessUnit": this.userData.businessUnit
                };
                this.consumableTransactionService.getLoginIdList(params).then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!data.loginIdList || data.loginIdList.length == 0) {
                        this.domain.requestingEmployee = {};
                        this.validateEmployee();
                    } else {
                        this.domain.requestingEmployee = data.loginIdList[0];
                        this.domain.header = {
                            ...this.domain.requestingEmployee
                        };
                        this.validateEmployee();
                        if (this.domain.requestingEmployee.loginId) {
                            this.promptForPassword();
                        }
                    }
                });
            }
        }
    }

    validateEmployee(skipLoginIdValidation) {
        if (skipLoginIdValidation) {
            return Promise.resolve();
        } else if (this.domain.gtSetup.employeeValidateTrans == 'T') {
            if (this.objectIsEmpty(this.domain.requestingEmployee)) {
                this.showWarningMessage("ENTER_VALID_LOGINID").then(() => {
                    this.invalidHeader();
                });
                return Promise.reject();
            } else {
                return Promise.resolve();
            }
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
            return Promise.resolve();
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.NULL_ALLOW && this.isNullOrEmptyString(this.domain.header.loginId)) {
            this.domain.invalidHeader = false;
            return Promise.resolve();
        } else if (this.objectIsEmpty(this.domain.requestingEmployee)) {
            if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.VALIDATION) {
                this.showWarningMessage('ENTER_VALID_LOGINID').then(() => {
                    this.invalidHeader();
                });
                return Promise.reject();
            } else {
                return this.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.invalidHeader = false;
                        return Promise.resolve();
                    } else {
                        this.invalidHeader();
                        return Promise.reject();
                    }
                });
            }
        } else {
            return Promise.resolve();
        }
    }

    invalidHeader() {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.timeout(() => {
            this.doFocus('requestingEmployee');
        }, 0);
    }

    promptForPassword() {
        if (this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
            angular.element("#authenticationModal").modal("show");
        }
    }

    validatePassword() {
        let params = {
            "loginId":  this.domain.requestingEmployee.loginId,
            "password": this.domain.requestingEmployee.password
        };
        this.consumableTransactionService.validatePassword(params).then(data => {
            angular.element("#authenticationModal").modal("hide");
            let warningMessage = null;
            if (data.message) {
                warningMessage = data.message;
            } else if (!data.isValid) {
                warningMessage = "PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION";
            } else {
                this.domain.invalidPassword = false;
            }
            if (warningMessage) {
                this.domain.requestingEmployee.password = null;
                this.showWarningMessage(warningMessage).then(() => {
                    angular.element("#authenticationModal").modal("show");
                });
            }
        });
    }

    closePasswordValidationModal() {
        angular.element("#authenticationModal").modal("hide");
        this.doFocus('requestingEmployee');
    }

    openConsumableInventoryFindForm(selectMultiple) {
        this.multiSelectItemNumber = selectMultiple;
        openConsumableInventoryFindForm(this, selectMultiple, true);
    }

    consumableInventoryFindFormGridClickOK(consumableItems) {
        this.duplicateFound = false;
        if (this.multiSelectItemNumber) {
            consumableItems.forEach(row => {
                this.addItemInList(row);
            });
        } else {
            this.addItemInList(consumableItems);
        }
        if (this.duplicateFound) {
            this.showWarningMessage("DUPLICATE_CONSUMABLE_TRANSACTION");
        }
        this.scope.$broadcast('TRANSACTIONS_ADDED');
    }

    keypressOnItemNumber(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.createRecord();
            this.domain.header.itemNumber = "";
            this.doFocus('consumableItem');
        }
    }

    allowCreate() {
        return this.domain.header.itemNumber && this.domain.header.itemNumber.length;
    }

    createRecord() {
        if (!this.isNullOrEmptyString(this.domain.header.itemNumber)) {
            let params = {
                "itemNumber":   this.domain.header.itemNumber,
                "rStatus":      "A",
                "businessUnit": this.userData.businessUnit
            };
            this.consumableTransactionService.getConsumableInventoryList(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.consumableInventoryList.length == 0) {
                        this.showWarningMessage("ENTER_VALID_CONSUMABLE_ITEM");
                    } else {
                        this.duplicateFound = false;
                        this.addItemInList(data.consumableInventoryList[0]);
                        if (this.duplicateFound) {
                            this.showWarningMessage("DUPLICATE_CONSUMABLE_TRANSACTION");
                        }
                        this.scope.$broadcast('TRANSACTIONS_ADDED');
                    }
                }
            });
        }
    }

    addItemInList(row) {
        let obj = this.domain.originalGridData.find(data => data.itemNumber == row.itemNumber);
        if (obj) {
            this.duplicateFound = true;
        } else {
            row.transQty = Math.min(row.qtyOnHand, 1);
            this.domain.originalGridData.push(angular.copy(row));
            this.domain.gridDataResults.push(angular.copy(row));
        }
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.gridDataResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    allowPrev() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex > 0 &&
               !this.domain.recordEdited;
    }

    allowNext() {
        return this.domain.gridDataResults &&
               this.domain.gridDataResults.length > 1 &&
               this.domain.currentRecordIndex < this.domain.gridDataResults.length - 1 &&
               !this.domain.recordEdited;
    }

    firstRecord() {
        this.domain.currentRecordIndex = 0;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow();
    }

    prevRecord() {
        this.domain.currentRecordIndex--;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow();
    }

    nextRecord() {
        this.domain.currentRecordIndex++;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow();
    }

    lastRecord() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.length - 1;
        this.setRecord(this.domain.gridDataResults[this.domain.currentRecordIndex]);
        this.updateGridRow();
    }

    canDeleteTransaction() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return selectedRows.length > 0 && !this.domain.recordEdited;
    }

    saveChanges() {
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.transQty)) {
            this.showWarningMessage("PLEASE_ENTER_POS_QTY").then(() => {
                this.doFocus('transQty');
            });
        } else if (this.domain.currentSelectedRecord.transQty > this.domain.currentSelectedRecord.qtyOnHand && this.name == 'outTransaction') {
            this.showWarningMessage("NO_QTY_AVAIL").then(() => {
                this.doFocus('transQty');
            });
        } else {
            this.domain.recordEdited = false;
            let index = this.getIndexFromList(this.domain.originalGridData, this.domain.currentSelectedRecord);
            if (index != -1) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }
            index = this.getIndexFromList(this.domain.gridDataResults, this.domain.currentSelectedRecord);
            if (index != -1) {
                this.domain.gridDataResults[index] = this.domain.currentSelectedRecord;
            }
            this.setRecord(this.domain.currentSelectedRecord);
            this.updateGridRow();
        }
    }

    deleteTransaction() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        selectedRows.forEach(row => {
            let index = this.getIndexFromList(this.domain.originalGridData, row);
            if (index != -1) {
                this.domain.originalGridData.splice(index, 1);
            }
            index = this.getIndexFromList(this.domain.gridDataResults, row);
            if (index != -1) {
                this.domain.gridDataResults.splice(index, 1);
            }
        });
        if (this.domain.gridDataResults.length) {
            this.setRecord(this.domain.gridDataResults[0]);
            this.domain.currentRecordIndex = 0;
        } else {
            this.setRecord(null);
            this.domain.currentRecordIndex = -1;
        }
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.domain.currentSelectedRecord = angular.copy(this.domain.originalGridRecord);
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.getIndexFromList(this.domain.gridDataResults, this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.setRecord(this.domain.gridDataResults[0]);
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    disableTransQty() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return !this.getEditAccess() || selectedRows.length != 1;
    }

    setRecord(row) {
        this.domain.currentSelectedRecord = angular.copy(row);
        this.domain.originalGridRecord = angular.copy(row);
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = !this.getEditAccess();
        editorConfig.bindingOptions = {
            "value":    'vm.domain.info.comments',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getIndexFromList(list, record) {
        return list.findIndex(x => {
            return record.itemNumber == x.itemNumber && record.businessUnit == x.businessUnit;
        });
    }

    allowCheck() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return !this.domain.recordEdited && selectedRows.length > 0;
    }

    cancelTransaction() {
        this.domain.info = {};
        this.domain.originalGridData = [];
        this.domain.currentSelectedRecord = null;
        this.domain.info.dateTaken = this.domain.transactionDate;
        this.createMapSource();
        this.timeout(() => {
            this.doFocus('requestingEmployee');
        }, 0);
    }

    cleanup(eventType, event) {
        let doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                if (this.domain.originalGridData && this.domain.originalGridData.length > 0 && this.name != 'consumableTransaction') {
                    event.preventDefault();
                    this.showWarningMessage('SAVE_DATA_WARNING');
                }
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ConsumableTransactionController;