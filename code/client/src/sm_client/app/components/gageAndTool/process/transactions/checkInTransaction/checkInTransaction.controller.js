// LINT_TAG 712056A025F8EE9D29774F98DE9A74B5C9C330CC120D60E8D30AD94131B49445
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../../../components.controller';
import TreeListController, { getTreeListInstance } from "../../../../treeList/treeList.controller";
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import GridController, { getGridInstance } from './../../../../grid/grid.controller';
import { openMaintenanceDetails } from './../../../common/maintenanceDetails/maintenanceDetails.controller';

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
        this.domain.invalidPassword = true;
        this.preventDefaultGridContainer = this.enums.PREVENT_DEFAULT_GRID_CONTAINER;
        this.preventDefaultGridConfig = this.getPreventDefaultGridConfig();
        this.domain.clearTab();
        this.focusId('gtTransactionInAssetNumber');
        if (this.name == 'checkInTransaction' && !this.transactionDate) {
            this.checkInTransactionService.getCurrentDBTime().then(data => {
                if (data.message) {
                    this.transactionDate = new Date();
                } else {
                    this.transactionDate = new Date(data.currentDate);
                }
            });
        }
        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.getGtType();
        let self = this;

        if (this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233 && this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233.accessType == 'E') {
            this.customerTabIsDisabled = false;
        } else {
            this.customerTabIsDisabled = true;
        }
        if (this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233 && this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233.accessType == 'E') {
            this.employeeTabIsDisabled = false;
        } else {
            this.employeeTabIsDisabled = true;
        }
        if (this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233 && this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233.accessType == 'E') {
            this.supplierTabIsDisabled = false;
        } else {
            this.supplierTabIsDisabled = true;
        }
        if (this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233 && this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233.accessType == 'E') {
            this.transferTabIsDisabled = false;
        } else {
            this.transferTabIsDisabled = true;
        }
        this.loadGtLocationList();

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

        $scope.$on('GT_TRANSACTION_DATA_FETCHED', ()=> {
            if (this.name != 'checkInTransaction') {
                this.selectAll = true;
                this.domain.transactionTreeData = this.domain.transactionTreeData.map(item => {
                    item.maintenanceDetailsNeeded = item.usesCount && item.usesCount > 0 && self.domain.gtSetup.calculateToolUsage != 'I';
                    item.maintenanceDetailsUpdated = false;
                    return item;
                });
                this.domain.originalTreeListData = this.domain.originalTreeListData.concat(this.domain.transactionTreeData);
                let size = this.domain.originalTreeListData.length;
                this.domain.originalTreeListData = this.sanitizeSelectedList(this.domain.originalTreeListData);
                if (size > this.domain.originalTreeListData.length) {
                    this.showWarningMessage('A_DUPLICATE_ASSET_NUMBER_ALREADY_EXISTS_IN_THE_TRANSACTION_LISTING');
                }
                this.loadTreeList();
            }
        });

        $scope.$on('GT_CANCEL_TRANSACTION_CHECK_IN', () => {
            if (this.name != 'checkInTransaction') {
                this.domain.originalTreeListData = [];
                this.currentSelectedRecord = {};
                this.loadTreeList();
            }
        });

        if (this.name == 'checkInTransaction') {
            this.getCurrentLoggedInUserData();
        }
    }

    getPreventDefaultGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.checkInTransactionService.getPreventDefaultColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 200;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            if (self.domain.preventDefaultGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                if (keys.length == 0) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                }
            }
        };

        return gridConfig;
    }

    getGtType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.checkInTransactionService.getGtType(params).then(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    getCurrentLoggedInUserData() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.checkInTransactionService.getLoginIdList(params).then(data => {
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
        if (this.domain.stateChanging) {
            return;
        } else if (this.domain.header.loginId == null || this.domain.header.loginId == "" || this.domain.header.loginId == undefined) {
            //nothing user should beable to nav if no login id exists and should bebale to use screen
            // this.domain.requestingEmployee = {};
            // this.validateEmployee();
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

                    if (this.domain.requestingEmployee.loginId) {
                        this.promptForPassword();
                    }
                }
            });
        }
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
                        if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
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
        if (this.domain.gtSetup.employeeValidateTrans == 'T' && this.domain.gtSetup.promptPasswd == 'T' && this.userData.loginId != this.domain.requestingEmployee.loginId) {
            angular.element("#authenticationModal").modal("show");
        }
    }

    validatePassword() {
        let params = {
            "loginId":  this.domain.requestingEmployee.loginId,
            "password": this.domain.requestingEmployee.password
        };

        this.checkInTransactionService.validatePassword(params).then(data => {
            angular.element("#authenticationModal").modal("hide");
            let warningMessage = null;
            if (data.message) {
                warningMessage = this.getVariMessage(data.message);
            } else if (!data.isValid) {
                warningMessage = this.getVariMessage("PLEASE_ENTER_A_VALID_LOGIN_PASSWORD_COMBINATION");
            } else {
                this.domain.invalidPassword = false;
            }

            if (warningMessage) {
                this.domain.requestingEmployee.password = null;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                    angular.element('#CheckInTransactionRequestEmployee').focus();
                });
            }
        });
    }

    closePasswordValidationModal() {
        angular.element("#authenticationModal").modal("hide");
        angular.element('#CheckInTransactionRequestEmployee').focus();
    }

    // common tree list functions

    generateTree() {
        this.toolNumbers = this.domain.originalTreeListData.map(row => row.toolNum);
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.domain.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.parentIdExpr]) ? row[this.parentIdExpr] : null;
            this.treeNodesByToolNum[row.toolNum] = row;
            this.childList[row.toolNum] = [];
        });

        this.domain.originalTreeListData.forEach(row => {
            if (row.parentIdExpr) {
                this.childList[row.parentIdExpr].push(row);
            }
        });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        this.currentSelectedRecord = angular.copy(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    getTreeListConfig(columns) {
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        let superContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.selectAll) {
                this.selectAll = false;
                let treeList = getTreeListInstance(this.domain.treeListContainer);
                treeList.selectAll();
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys = event.selectedRowKeys;
            let selectedRows = [];
            if (this.canCheckInPartialTransaction() && (event.currentDeselectedRowKeys.length && event.currentSelectedRowKeys.length == 0)) {
                this.domain.selectedRows = event.selectedRowsData;
                return;
            }
            if (this.checkSameSelectedRows(selectedRowKeys)) {
                return;
            }
            if (this.domain.recordEdited) {
                this.selectTreeListRows(this.domain.selectedRows);
                return;
            }
            this.clearVisitedList();
            selectedRowKeys.forEach(node => {
                this.selectRowsRecursively(node, selectedRows);
            });
            this.domain.selectedRows = this.sanitizeSelectedList(selectedRows);
            this.clearVisitedList();
            if (selectedRowKeys.length != this.domain.selectedRows.length) {
                this.selectTreeListRows(this.domain.selectedRows);
            }
            if (selectedRowKeys.length > 0) {
                this.currentSelectedKey = selectedRowKeys[0];
                this.currentSelectedRecord = angular.copy(this.domain.selectedRows[0]);
            }
            if (event.currentDeselectedRowKeys.length == 0 && event.selectedRowsData.length > 0) {
                this.loadCheckOutComment(event.selectedRowsData[0]);
            }
        };
        treeListConfig.onRowClick = (e, row) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.currentSelectedKey = row.data.toolNum;
                this.currentSelectedRecord = angular.copy(row.data);
                this.parentScope.scope.vm.commentsOutMemoText = "";
                if (this.currentSelectedRecord && this.currentSelectedRecord.outMtsn) {
                    this.loadCheckOutComment(this.currentSelectedRecord);
                }
            }
        };
        return treeListConfig;
    }

    loadCheckOutComment(record) {
        this.parentScope.scope.vm.commentsOutMemoText = "";
        if (record && record.outMtsn) {
            let getOutMtsnParams = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         record.outMtsn,
                "businessUnit": record.businessUnit
            };

            this.checkInTransactionService.getMemoText(getOutMtsnParams).then( data => {
                if (data.message) {
                    let warningMessage = this.getVariMessage(data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.parentScope.scope.vm.commentsOutMemoText = data.memoHtml;
                }
            });
        }
    }

    checkSameSelectedRows(gridSelectedRows) {
        return angular.equals(gridSelectedRows.sort(), this.domain.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list) {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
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
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        treeList.selectRowsByIndexes(index);
        this.currentSelectedKey = treeList.getKeyByRowIndex(index);
        this.currentSelectedRecord = angular.copy(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    firstRecord() {
        this.navigateGrid(0);
    }

    lastRecord() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let index = treeList.totalCount() - 1;
        this.navigateGrid(index);
    }

    nextRecord() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    allowSaveOrCancel() {
        return this.domain.recordEdited;
    }

    allowNext() {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.currentSelectedKey) {
            let treeList = getTreeListInstance(this.domain.treeListContainer);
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
        if (this.domain.recordEdited) {
            return false;
        } else if (this.currentSelectedKey) {
            let treeList = getTreeListInstance(this.domain.treeListContainer);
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

    canDeleteTransaction() {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.domain.selectedRows.length == 0) {
            return false;
        } else if (this.canCheckInPartialTransaction()) {
            return true;
        } else {
            let toolList = this.domain.selectedRows.map(row => row.toolNum);
            let flag = true;
            this.domain.selectedRows.forEach(row => {
                if (row.parentIdExpr) {
                    flag = flag & toolList.includes(row.parentIdExpr);
                }
            });
            return flag;
        }
    }

    canCheckInPartialTransaction() {
        return !this.objectIsEmpty(this.domain.gtPwAdmin) && this.domain.gtPwAdmin.allowSubToolDeletion == 'T';
    }

    removeTransaction() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_SELECTED_ASSET_NUMBERS_FROM_LIST'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.removeTransactionFromCheckIn();
            }
        });
    }

    removeTransactionFromCheckIn() {
        let toolList = this.domain.selectedRows.map(row => row.toolNum);
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.domain.selectedRows = [];
        this.currentSelectedKey = null;
        this.generateTree();
        if (this.domain.originalTreeListData.length == 0) {
            this.resetScreenData();
        }
    }

    showLoginIdFindForm() {
        angular.element("#loginIdQuery").modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRows) {
        this.domain.header = {
            ...selectedRows[0]
        };
        angular.element("#loginIdQuery").modal('hide');
        this.getRequestEmployee();
    }

    recordIsEdited() {
        this.domain.recordEdited = true;
    }

    checkNavigationValidity() {
        if (this.domain.originalTreeListData.length) {
            this.openSaveCancelWarningModal();
            return true;
        }
        return false;
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    openSaveCancelWarningModal() {
        if (this.name != 'checkInTransaction') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    fieldReadOnly() {
        return this.objectIsEmpty(this.currentSelectedKey);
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
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            default:
                break;
        }
        return doLogout;
    }

    focusId(id) {
        this.$timeout(() => {
            angular.element('#' + id).focus();
        }, 0);
    }

    createRecord() {
        if (this.domain.header.toolNum != null && this.domain.header.toolNum != '') {
            let params = {
                "toolNumList":  [ this.domain.header.toolNum ],
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit
            };
            let transactionPromise = this.fetchTransactionData(params);

            if (transactionPromise) {
                transactionPromise.then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!data.transactionList || data.transactionList.length == 0) {
                        let message = this.vari[0].PLEASE_ENTER_A_VALID_ASSET_NUMBER_1_BEFORE_CONTINUING;
                        message = message.replace('%1%', this.domain.header.toolNum);
                        this.showWarningMessage(message);
                    } else {
                        this.getGtMaster(this.domain.header.toolNum)
                            .then(result => {
                                if (result.message) {
                                    let message = this.getVariMessage(result.message);
                                    this.showWarningMessage(message);
                                }
                                this.domain.transactionTreeData = data.transactionList ? data.transactionList : [];
                                this.domain.transactionTreeData.forEach(row => {
                                    row.gtLocationList = result.locations;
                                    if (result.locations.length === 1) {
                                        row.location = result.locations[0].location;
                                    }
                                    row.gtLocationList.unshift({});
                                });
                                this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
                            });
                    }
                });
            }
        }
    }

    fetchTransactionData(params) {
        if (this.domain.screenName == "FromSupplier") {
            return this.checkInTransactionService.getTransactionInFromSupplierList(params);
        } else if (this.domain.screenName == "TransferIn") {
            return this.checkInTransactionService.getTransactionInFromTransferList(params);
        } else if (this.domain.screenName == "ByEmployee") {
            return this.checkInTransactionService.getTransactionInByEmployeeList(params);
        } else if (this.domain.screenName == "FromCustomer") {
            return this.checkInTransactionService.getTransactionInFromCustomerList(params);
        }
        return null;
    }

    checkInTransactionData(warningAccepted = []) {
        if (this.domain.header.loginId == null || this.domain.header.loginId == undefined) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                this.invalidHeader();
            }).catch(err => {
                this.invalidHeader();
            });
        } else {
            if (this.domain.screenName == "FromCustomer") {
                this.domain.selectedRows.forEach(row => {
                    if (row.customerNumber) {
                        this.dataService.addMRUEntry( "customerNumberMRU", row.customerNumber);
                    }
                });
            }
            // TODO: Client side validation needed for requirement WR-VII-JW-0095.05 - 06
            let commentsText = this.commentsInMemoText;
            this.domain.selectedRows = this.domain.selectedRows.map(item => {
                item.commentInText = commentsText;
                item.inDate = this.transactionDate;
                return item;
            });
            let params = {
                "transactionList": [ ...this.domain.selectedRows ],
                "gtType":          this.userData.gtData.gtype,
                "stockRoom":       this.userData.gtData.stockRoom,
                "employee":        this.domain.header.loginId,
                "warningAccepted": warningAccepted,
                "businessUnit":    this.userData.businessUnit
            };

            let response = this.checkInTransactionDataResponse(params);
            if (response) {
                response.then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!this.objectIsEmpty(data.failsList)) {
                        this.validateCheckInServerSide(data.failsList);
                    } else {
                        if (!this.objectIsEmpty(data.advisoryList)) {
                            this.advisoryMessageDisplay(data.advisoryList);
                        }
                        this.removeTransactionFromCheckIn();
                        this.resetScreenData();
                    }
                });
            }
        }
    }

    resetScreenData() {
        this.commentsInMemoText = "";
        this.commentsOutMemoText = "";
        // this.domain.header = {};
    }

    validateCheckInServerSide(failsList) {
        let mapFieldToTools = {};
        let preventList = [];
        let preventToolList = [];
        this.fieldLabels = {
            "location":       this.vari[0].STOCK_ROOM_LOCATION,
            "calDueDate":     this.vari[0].DATE_NEXT_CALIBRATION_DUE,
            "certificateNum": this.vari[0].CERTIFICATE_NUMBER,
            "customerNumber": this.vari[0].CUSTOMER,
            "owningContract": this.vari[0].CONTRACT,
        };
        for (let tool in failsList) {
            let fails = failsList[tool];
            for (let field in fails) {
                if (fails[field] == this.enums.VALIDATION_TYPE.VALIDATION) {
                    if (!preventList.includes(field)) {
                        preventList.push(field);
                    }
                    if (!preventToolList.includes(tool)) {
                        preventToolList.push(tool);
                    }
                    continue;
                }
                if (!mapFieldToTools[field]) {
                    mapFieldToTools[field] = [];
                }
                mapFieldToTools[field].push(tool);
            }
        }
        if (preventList.length) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.showWarningMessage(message);
            this.deSelectRowsByKeys(preventToolList);
        } else if (Object.keys(mapFieldToTools).length) {
            let failList = Object.keys(mapFieldToTools);
            this.showNextWarningMessage(0, failList, mapFieldToTools);
        }
    }

    showNextWarningMessage(index, failList, mapFieldToTools, acceptedWarnings = []) {
        if (index == failList.length) {
            this.checkInTransactionData(acceptedWarnings);
            return;
        }
        let field = failList[index];
        let message = this.getVariMessage('YES_NO_VARIABLE');
        message = message.replace('%1%', this.fieldLabels[field]);
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList, mapFieldToTools, acceptedWarnings);
            }
            this.deSelectRowsByKeys(mapFieldToTools[field]);
        });
    }

    deSelectRowsByKeys(keys = []) {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        treeList.deselectRows(keys);
    }

    advisoryMessageDisplay(advisoryList) {
        let calDueDate = [];
        let pmDueDate = [];
        for (let tool in advisoryList) {
            let fails = advisoryList[tool];
            for (let field in fails) {
                if (field == "calDueDate") {
                    if (!calDueDate[tool]) {
                        calDueDate[tool] = fails;
                    }
                    continue;
                } else if (field == "pmDueDate") {
                    if (!pmDueDate[tool]) {
                        pmDueDate[tool] = fails;
                    }
                    continue;
                }
            }
        }
        if (Object.keys(calDueDate).length || Object.keys(pmDueDate).length) {
            let message = '';
            message = message + this.getVariMessage('ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_AND_OR_PM_BASE') + "\n\n";
            for (const [ key, value ] of Object.entries(calDueDate)) {
                message = message + this.vari[0].ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_END + '\n\n';
                message = message.replace('%1%', key).replace("%2%", value.calDueDate.toolNumDesc || "").replace("%3%", value.calDueDate.calDueDate ? this.dateToFrmtDate(value.calDueDate.calDueDate) : '' );
            }
            for (const [ key, value ] of Object.entries(pmDueDate)) {
                for (var i = 0; i < value.pmDueDate.pmList.length; i++) {
                    message = message + this.vari[0].ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_PM_END + '\n\n';
                    message = message.replace('%1%', key).replace("%2%", value.pmDueDate.toolNumDesc || "").replace("%3%", value.pmDueDate.pmList[i].pmType || "" ).replace("%4%", value.pmDueDate.pmList[i].pmDueDate ? this.dateToFrmtDate(value.pmDueDate.pmList[i].pmDueDate) : '' );
                }
            }
            this.showWarningMessage(message);
        }
    }

    checkInTransactionDataResponse(params) {
        if (this.domain.screenName == "FromSupplier") {
            return this.checkInTransactionService.saveGtTransactionInFromSupplier(params);
        } else if (this.domain.screenName == "TransferIn") {
            return this.checkInTransactionService.saveGtTransactionInTransferIn(params);
        } else if (this.domain.screenName == "ByEmployee") {
            return this.checkInTransactionService.checkInTransactionInByEmployee(params);
        } else if (this.domain.screenName == "FromCustomer") {
            return this.checkInTransactionService.saveGtTransactionInFromCustomer(params);
        }
        return null;
    }

    convertStringToDateForListData(dateFields) {
        this.domain.originalTreeListData.forEach(row => {
            dateFields.forEach(field => {
                row[field] = row[field] ? new Date(row[field]) : null;
            });
        });
    }

    getGtData() {
        let gtData = {
            "gtype":         this.userData.gtData.gtype,
            "stockRoom":     this.userData.gtData.stockRoom,
            "stockRoomList": this.userData.gtData.stockRoomList,
            "readOnly":      true
        };
        if (this.domain.screenName == "TransferIn") {
            gtData.isForTransfer = true;
            // gtData.readOnly = false;
        }
        return gtData;
    }

    findMultipleAsset() {
        angular.element('#assetNumberQuery').modal('show');
        let statusList = this.domain.statusList;
        let gtData = this.getGtData();
        openAssetNumberFindForm(this, true, gtData, {
            "statusList": [ ...statusList ]
        });
    }

    openAssetNumberFindForm() {
        angular.element('#assetNumberQuery').modal('show');
        let statusList = this.domain.statusList;
        let gtData = this.getGtData();
        openAssetNumberFindForm(this, false, gtData, {
            "statusList": [ ...statusList ]
        });
    }

    assetNumberFindFormGridClickOK(dataList, multiple) {
        //if (multiple) {
        if (dataList && dataList.length > 0) {
            let params = {
                "toolNumList":  dataList.map(row => row.toolNum),
                "gtype":        dataList[0].gtype,
                "stockRoom":    dataList[0].stockRoom,
                "businessUnit": this.userData.businessUnit
            };
            let transactionPromise = this.fetchTransactionData(params);
            if (transactionPromise) {
                transactionPromise.then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else {
                        this.filterStockRoomLocationDropDownList(dataList[0])
                            .then(result => {
                                if (result.message) {
                                    this.warningMessage = this.getVariMessage(result.message);
                                    angular.element('#warningMess').modal('show');
                                    return;
                                }
                                this.domain.transactionTreeData = data.transactionList ? data.transactionList : [];
                                this.domain.transactionTreeData.forEach(row => {
                                    row.gtLocationList = result.locations;
                                    if (result.locations.length === 1) {
                                        row.location = result.locations[0].location;
                                    }
                                    row.gtLocationList.unshift({});
                                });
                                this.$timeout(()=> {
                                    this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
                                }, 1000);
                            });
                    }
                });
            }
        }
        // } else {
        //     this.domain.transactionTreeData = dataList ? dataList : [];
        //     this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
        // }
        angular.element('#assetNumberQuery').modal('hide');
        this.focusId('gtTransactionInAssetNumber');
    }

    allowCreate() {
        return this.domain.header.toolNum && this.domain.header.toolNum.length;
    }

    allowCheckIn() {
        return !this.domain.recordEdited && this.domain.selectedRows.length;
    }

    allowCancelCheckIn() {
        return !this.domain.recordEdited && this.domain.originalTreeListData.length;
    }

    cancelCheckInTransaction() {
        this.$scope.$broadcast('GT_CANCEL_TRANSACTION_CHECK_IN');
        this.resetScreenData();
    }

    allowMaintenanceDetails() {
        return this.currentSelectedRecord && this.currentSelectedRecord.toolNum && this.currentSelectedRecord.intervalCount;
    }

    maintenanceDetails() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "toolNum":      this.currentSelectedRecord.toolNum
        };
        this.checkInTransactionService.getgtMasterPreventiveMaintenance(params).then(data => {
            if (data.message) {
                // angular.element("#preventDefaultModal").modal("hide");
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.preventDefaultGridData = data.gtPreventMaintenanceList.filter(item => item.pmType == 'Interval');
                if (this.domain.preventDefaultGridData.length == 1) {
                    openMaintenanceDetails(this, this.domain.preventDefaultGridData[0]);
                } else {
                    angular.element("#preventDefaultModal").modal("show");
                }
            }
        });
    }

    openMaintenanceDetails() {
        let dataGrid = getGridInstance(this.preventDefaultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        if (selectedRows && selectedRows[0]) {
            openMaintenanceDetails(this, selectedRows[0]);
        }
    }

    maintenanceDetailCallback(newInterval) {
    }

    getEditorConfigCheckOut() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsOutMemoText',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    getEditorConfigCheckIn() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = 'false';
        editorConfig.bindingOptions = {
            "value":    'vm.commentsInMemoText',
            "readOnly": 'false',
            "disabled": 'false'
        };
        return editorConfig;
    }

    keypressOnAssetNumber(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.createRecord();
            this.domain.header.toolNum = "";
            this.focusId('gtTransactionInAssetNumber');
        }
    }

    loadGtLocationList() {
        if (!this.domain.gtLocationList || this.domain.gtLocationList.length === 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "status":       "A",
            };
            this.dataService.listStockRoomLocation(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        this.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMess').modal('show');
                    } else {
                        this.domain.gtLocationList = data.gtLocationList;
                        this.domain.gtLocationList.unshift({});
                    }
                });
        }
    }

    filterStockRoomLocationDropDownList(gtMaster) {
        if (gtMaster && gtMaster.useAssetStockLocRel === "T") {
            let params = {
                "toolNum":      gtMaster.toolNum,
                "businessUnit": this.userData.businessUnit,
            };
            return this.dataService.getAssetToStockRoomLocationRelList(params)
                .then(data => {
                    data = data.data;
                    if (data.message) {
                        return  { 'message': data.message };
                    } else {
                        let locations = data.assetToStockRoomLocationList.map(row => row.location + "#" + row.gtype + "#" + row.stockRoom) ;
                        let filteredLocations = this.domain.gtLocationList.filter(row => {
                            return locations.includes(row.location + "#" + row.gtype + "#" + row.stockRoom);
                        });
                        return { 'locations': filteredLocations };
                    }
                });
        } else {
            return new Promise((resolve) => {
                let locations = this.domain.gtLocationList.filter(row => row.gtype === gtMaster.gtype && row.stockRoom === gtMaster.stockRoom);
                resolve( { 'locations': locations });
            });
        }
    }

    getGtMaster(toolNumber) {
        let params = {
            "toolNum":      toolNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.findAssetNumberList(params).then(data => {
            if (data.data.message) {
                return { 'message': data.data.message };
            }
            return this.filterStockRoomLocationDropDownList(data.data.gtMasterList[0]);
        });
    }
}

export default CheckInTransactionController;
