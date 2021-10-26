// LINT_TAG 2E663EF34FA7375EF9A4E714ED9A9C31C125E7B44461E4E3F1993FC3977EFDC
'use strict';

import ComponentController from '../../../../components.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openConsumableInventoryFindForm } from '../../../../common/consumableInventoryFindForm/consumableInventoryFindForm.controller';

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

    getRequestEmployee() {
        if (this.domain.header.loginId) {
            if (this.domain.stateChanging) {
                return;
            } else if (this.isNullOrEmptyString(this.domain.header.loginId)) {
                this.domain.requestingEmployee = {};
                this.validateEmployee();
            } else if (this.domain.requestingEmployee.loginId == this.domain.header.loginId) {
                this.domain.header = {
                    ...this.domain.requestingEmployee
                };
                if (this.domain.invalidPassword) {
                    this.promptForPassword();
                }
            } else if (this.domain.gtSetup.employeeValidateTrans === 'T') {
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

    validateEmployee() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T') {
            if (this.objectIsEmpty(this.domain.requestingEmployee)) {
                this.showWarningMessage("ENTER_VALID_LOGINID").then(() => {
                    this.invalidHeader();
                });
            }
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.NULL_ALLOW && this.isNullOrEmptyString(this.domain.header.loginId)) {
            this.domain.invalidHeader = false;
        } else if (this.objectIsEmpty(this.domain.requestingEmployee)) {
            if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.VALIDATION) {
                this.showWarningMessage('ENTER_VALID_LOGINID').then(() => {
                    this.invalidHeader();
                });
            } else {
                this.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.domain.invalidHeader = false;
                    } else {
                        this.invalidHeader();
                    }
                });
            }
        }
    }

    invalidHeader() {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.doFocus('requestingEmployee');
    }

    promptForPassword() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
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
                    this.doFocus('requestingEmployee');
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
            this.domain.originalGridData.push(angular.copy(row));
            this.domain.gridDataResults.push(angular.copy(row));
        }
    }

    doFocus(id) {
        this.timeout(() => {
            angular.element('#' + id).focus();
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