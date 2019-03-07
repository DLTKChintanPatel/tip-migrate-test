// LINT_TAG 58148FC46DD40C67576FEC26A238735B9B80B1E063EB0E8862FCADF9B7D47520
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../../../components.controller';
import TreeListController, { getTreeListInstance } from "../../../../treeList/treeList.controller";

class CheckInTransactionController extends ComponentController {
    constructor(name, checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = checkInTransactionDomain;
        this.Scope = $scope.vm;
        this.$stateParams = $stateParams;
        this.$scope = $scope;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.checkInTransactionService = checkInTransactionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.stateChanging = false;
        this.domain.clearTab();
        if (this.name != 'checkInTransaction') {
            this.focusId('CheckInTransactionRequestEmployee');
        }
        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if(this.objectIsEmpty(this.domain.gtSetup) || this.domain.gtSetup.gtType) {
            this.getGtType();
        }

        let self = this;

        if(this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233 && this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233.accessType == 'E'){
            this.customerTabIsDisabled = false;
        } else{
            this.customerTabIsDisabled = true;
        }
        if(this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233 && this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233.accessType == 'E'){
            this.employeeTabIsDisabled = false;
        } else{
            this.employeeTabIsDisabled = true;
        }
        if(this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233 && this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233.accessType == 'E'){
            this.supplierTabIsDisabled = false;
        } else{
            this.supplierTabIsDisabled = true;
        }
        if(this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233 && this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233.accessType == 'E'){
            this.transferTabIsDisabled = false;
        } else{
            this.transferTabIsDisabled = true;
        }

        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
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

        if (this.name == 'checkInTransaction') {
            this.getCurrentLoggedInUserData();
        }

    }

    getGtType() {
        let params = {
            businessUnit: this.userData.businessUnit,
            gtType: this.userData.gtData.gtype
        };
        this.checkInTransactionService.getGtType(params).then(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    getCurrentLoggedInUserData() {
        let params = {
            loginId: this.userData.loginId,
            businessUnit: this.userData.businessUnit
        };
        this.checkInTransactionService.getLoginIdList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentUserData = data.loginIdList[0];
                if (this.name != 'checkInTransaction' && this.name != 'ByEmployee') {
                    this.domain.header = {
                        ...this.domain.currentUserData
                    };
                    this.domain.requestingEmployee = angular.copy(this.domain.currentUserData);
                }
            }
        });
    }

    getRequestEmployee() {
        if (this.domain.stateChanging) {
            return;
        } else if (this.domain.header.loginId == null || this.domain.header.loginId == "") {
            this.domain.requestingEmployee = {};
            this.validateEmployee();
        } else if (this.domain.requestingEmployee.loginId == this.domain.header.loginId) {
            this.domain.header = {
                ...this.domain.requestingEmployee
            };
        } else {
            let params = {
                loginId: this.domain.header.loginId,
                businessUnit: this.userData.businessUnit
            };
            this.checkInTransactionService.getLoginIdList(params).then(data => {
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
                }
            });
        }
    }

    requestEmployeeChanged() {
        this.domain.requestingEmployee = {};
        this.domain.header = {
            ...this.domain.header,
            firstName: '',
            lastName: '',
            deptNum: '',
            workShift: ''
        };
    }

    invalidHeader() {
        this.domain.invalidHeader = true;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        angular.element('#CheckInTransactionRequestEmployee').focus();
    }

    validateEmployee() {
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.objectIsEmpty(this.domain.requestingEmployee)) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                this.invalidHeader();
            }).catch(err => {
                this.invalidHeader();
            });
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.OFF) {
            this.domain.invalidHeader = false;
        } else if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.NULL_ALLOW && (this.domain.header.loginId == null || this.domain.header.loginId == '')) {
            this.domain.invalidHeader = false;
        } else {
            if (this.objectIsEmpty(this.domain.requestingEmployee)) {
                if (this.domain.gtSetup.employeeValidate != this.enums.VALIDATION_TYPE.LOOKUP) {
                    this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                        this.invalidHeader();
                    }).catch(err => {
                        this.invalidHeader();
                    });
                } else {
                    this.messageDialogBoxService.show('THE_REQUESTING_EMPLOYEE_IS_NOT_A_VALID_LOGIN_ID_DO_YOU_WISH_TO_CONTINUE',
                        this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                            if(res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                this.domain.invalidHeader = false;
                            } else {
                                this.invalidHeader();
                            }
                        }).catch(err => {
                            this.invalidHeader();
                        });
                }
            }
        }
    }

    promptForPassword() {
        if (this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {

        }
    }

    // common tree list functions

    generateTree() {
        this.toolNumbers = this.originalTreeListData.map(row => row.toolNum);
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.parentIdExpr]) ? row[this.parentIdExpr] : null;
            this.treeNodesByToolNum[row.toolNum] = row;
            this.childList[row.toolNum] = [];
        });

        this.originalTreeListData.forEach(row => {
            if (!!row.parentIdExpr) {
                this.childList[row.parentIdExpr].push(row);
            }
        });
    }

    valueChanged(){
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        let treeList = getTreeListInstance(this.treeListContainer);
        this.currentSelectedRecord = angular.copy(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    getTreeListConfig(columns) {
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            mode: 'multiple',
            allowSelectAll: false,
            selectAllMode: 'allPages',
            showCheckBoxesMode: 'none'
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys = event.selectedRowKeys;
            let selectedRows = [];
            if (this.checkSameSelectedRows(selectedRowKeys)) {
                return;
            }
            if (this.domain.recordEdited) {
                this.selectTreeListRows(this.selectedRows);
                return;
            }
            this.clearVisitedList();
            selectedRowKeys.forEach(node => {
                this.selectRowsRecursively(node, selectedRows);
            });
            this.selectedRows = this.sanitizeSelectedList(selectedRows);
            this.clearVisitedList();
            if (selectedRowKeys.length != this.selectedRows.length) {
                this.selectTreeListRows(this.selectedRows);
            }
        };
        treeListConfig.onRowClick = (row) => {
            if (!this.domain.recordEdited) {
                this.currentSelectedKey = row.data.toolNum;
                this.currentSelectedRecord = angular.copy(row.data);
            }
        };
        return treeListConfig;
    }

    checkSameSelectedRows(gridSelectedRows) {
        return angular.equals(gridSelectedRows.sort(), this.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list) {
        let treeList = getTreeListInstance(this.treeListContainer);
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList() {
        this.visited = {};
    }

    selectRowsRecursively(node, list) {
        if (!this.visited[node]) {
            this.visited[node] = true;
            list.push(this.treeNodesByToolNum[node]);
            this.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    sanitizeSelectedList(nodeList) {
        let visited = {};
        let selectedList = [];
        nodeList.forEach(node => {
            if (!visited[node.toolNum]) {
                selectedList.push(node);
                visited[node.toolNum] = true;
            }
        });
        return selectedList;
    }

    navigateGrid(index) {
        let treeList = getTreeListInstance(this.treeListContainer);
        treeList.selectRowsByIndexes(index);
        this.currentSelectedKey = treeList.getKeyByRowIndex(index);
        this.currentSelectedRecord = angular.copy(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    firstRecord() {
        this.navigateGrid(0);
    }

    lastRecord() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let index = treeList.totalCount() - 1;
        this.navigateGrid(index);
    }

    nextRecord() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    allowSaveOrCancel() {
        return this.domain.recordEdited;
    }

    allowNext() {
        if(this.domain.recordEdited){
            return false;
        } else if (this.currentSelectedKey) {
            let treeList = getTreeListInstance(this.treeListContainer);
            let index = treeList.getRowIndexByKey(this.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (treeList.totalCount() == (index + 1)) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    allowPrev() {
        if(this.domain.recordEdited){
            return false;
        } else if (this.currentSelectedKey) {
            let treeList = getTreeListInstance(this.treeListContainer);
            let index = treeList.getRowIndexByKey(this.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (index == 0) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    allowMaintenanceDetails() {
        return false;
    }

    canDeleteTransaction() {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.selectedRows.length == 0) {
            return false;
        } else if (this.canCheckInPartialTransaction()) {
            return true;
        } else {
            let toolList = this.selectedRows.map(row => row.toolNum);
            let flag = true;
            this.selectedRows.forEach(row => {
                if (!!row.parentIdExpr) {
                    flag = flag & toolList.includes(row.parentIdExpr);
                }
            });
            return flag;
        }
    }

    canCheckInPartialTransaction() {
        return false;
    }

    removeTransaction() {
        let toolList = this.selectedRows.map(row => row.toolNum);
        this.originalTreeListData = this.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.selectedRows = [];
        this.currentSelectedKey = null;
        this.generateTree();
    }

    showLoginIdFindForm(){
        angular.element("#loginIdQuery").modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRows){
        this.domain.header = {
            ...selectedRows[0]
        }
        angular.element("#loginIdQuery").modal('hide');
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

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    openSaveCancelWarningModal() {
        this.showWarningMessage('SAVE_DATA_WARNING');
    }

    fieldReadOnly() {
        return this.objectIsEmpty(this.currentSelectedRecord);
    }

    showModal(id) {
        if (!id) return;
        if (!id.includes('#')) {
            id = '#' + id;
        }
        angular.element(id).modal('show');
    }

    hideModal(id) {
        if (!id) return;
        if (!id.includes('#')) {
            id = '#' + id;
        }
        angular.element(id).modal('hide');
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                $log.info("goingtostate=", super.getGoingToState());
                if (this.checkNavigationValidity()) {
                    event.preventDefault();
                } else {
                    this.domain.stateChanging = true;
                }
                doLogout = false;
                break;
            default:
                super.cleanup();
        }
        return doLogout;
    }

    focusId(id) {
        this.$timeout(() => {
            angular.element('#' + id).focus();
        }, 0);
    }

}

export default CheckInTransactionController;
