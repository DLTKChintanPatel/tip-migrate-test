// LINT_TAG 3A905150AFC8E003075CC3CDA34C4C7CBAE9CE6C2C202C364AA404C25D0257D4
'use strict';
import $log from 'hlog';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import ComponentController from '../../../../components.controller';
import TreeListController, { getTreeListInstance } from "../../../../treeList/treeList.controller";
import { openAssetNumberFindForm } from '../../../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../../grid/grid.controller';
import GridController from './../../../../grid/grid.controller';
import { openMaintenanceDetails } from './../../../common/maintenanceDetails/maintenanceDetails.controller';

class CheckOutTransactionController extends ComponentController {
    constructor(name, checkOutTransactionService, dataService, $state, checkOutTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = checkOutTransactionDomain;
        this.Scope = $scope.vm;
        this.$stateParams = $stateParams;
        this.$scope = $scope;
        this.$timeout = $timeout;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.checkOutTransactionService = checkOutTransactionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.domain.stateChanging = false;
        this.domain.invalidPassword = true;
        // this.preventDefaultGridContainer = this.enums.PREVENT_DEFAULT_GRID_CONTAINER;
        // this.preventDefaultGridConfig = this.getPreventDefaultGridConfig();
        this.domain.clearTab();
        this.focusId('gtTransactionOutAssetNumber');
        if (this.name == 'checkOutTransaction' && !this.domain.transactionDate) {
            this.checkOutTransactionService.getCurrentDBTime().then(data => {
                if (data.message) {
                    this.domain.transactionDate = new Date();
                } else {
                    this.domain.transactionDate = new Date(data.currentDate);
                }
                this.resetScreenData();
            });
        }
        if (this.userData.gtData) {
            this.domain.gtPwAdmin = this.userData.gtData.gtPwadmin;
        }
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.getGtType();

        this.getAssetStatusList();
        this.getDateOfExpectedReturn();
        let self = this;

        // if(this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233 && this.userData.gtData.gtAccessMap.GTfrmCheckInCustomer233.accessType == 'E'){
        //     this.customerTabIsDisabled = false;
        // } else{
        //     this.customerTabIsDisabled = true;
        // }
        // if(this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233 && this.userData.gtData.gtAccessMap.GTfrmCheckInEmp233.accessType == 'E'){
        //     this.employeeTabIsDisabled = false;
        // } else{
        //     this.employeeTabIsDisabled = true;
        // }
        // if(this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233 && this.userData.gtData.gtAccessMap.GTfrmCheckInSupplier233.accessType == 'E'){
        //     this.supplierTabIsDisabled = false;
        // } else{
        //     this.supplierTabIsDisabled = true;
        // }
        // if(this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233 && this.userData.gtData.gtAccessMap.GTfrmTransferInEmp233.accessType == 'E'){
        //     this.transferTabIsDisabled = false;
        // } else{
        //     this.transferTabIsDisabled = true;
        // }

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
            if (this.name != 'checkOutTransaction') {
                this.selectAll = true;
                // this.domain.transactionTreeData = this.domain.transactionTreeData.map(item => {
                //     item.maintenanceDetailsNeeded = item.usesCount && item.usesCount > 0 && self.domain.gtSetup.calculateToolUsage != 'I';
                //     item.maintenanceDetailsUpdated = false;
                //     return item;
                // });
                this.domain.originalTreeListData = this.domain.originalTreeListData.concat(this.domain.transactionTreeData);
                let size = this.domain.originalTreeListData.length;
                this.domain.originalTreeListData = this.sanitizeSelectedList(this.domain.originalTreeListData);
                if (size > this.domain.originalTreeListData.length) {
                    this.showWarningMessage('A_DUPLICATE_ASSET_NUMBER_ALREADY_EXISTS_IN_THE_TRANSACTION_LISTING');
                }
                this.loadTreeList();
            }
        });

        $scope.$on('GT_CANCEL_TRANSACTION_CHECK_OUT', () => {
            if (this.name != 'checkOutTransaction') {
                this.domain.originalTreeListData = [];
                this.currentSelectedRecord = {};
                this.loadTreeList();
            }
        });

        if (this.name == 'checkOutTransaction') {
            this.getCurrentLoggedInUserData();
        }
    }

    // getPreventDefaultGridConfig() {
    //     let self = this;
    //     let gridConfig = new GridController().getGridDefaultConfig();
    //     gridConfig['columns'] = this.checkOutTransactionService.getPreventDefaultColumns(this.vari[0]);
    //     gridConfig['columnAutoWidth'] = true;
    //     gridConfig['wordWrapEnabled'] = true;
    //     gridConfig['bindingOptions'] =  {
    //         dataSource: 'vm.results'
    //     };
    //     gridConfig['height'] = 200;
    //     gridConfig.onContentReady = (e) => {
    //         $log.info('onContentReady', e);
    //         if(self.domain.preventDefaultGridData.length > 0) {
    //             var keys = e.component.getSelectedRowKeys();
    //             if (keys.length == 0) {
    //                 $log.info("Selecting First Row");
    //                 e.component.selectRowsByIndexes(0);
    //             }
    //         }
    //     };

    //     return gridConfig;
    // }

    getGtType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        this.checkOutTransactionService.getGtType(params).then(data => {
            this.domain.gtSetup = data.gtType;
        });
    }

    getDateOfExpectedReturn() {
        if (!this.domain.dateOfExpectedReturn) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "gtType":       this.userData.gtData.gtype
            };
            this.checkOutTransactionService.getDateOfExpectedReturnForCheckOut(params).then(data => {
                this.domain.dateOfExpectedReturn = data.dateOfExpectedReturn ? new Date(data.dateOfExpectedReturn) : null;
                this.resetScreenData();
                this.$scope.$broadcast('DATE_OF_EXPECTED_RETURN');
            });
        }
    }

    getCurrentLoggedInUserData() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.checkOutTransactionService.getLoginIdList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentUserData = data.loginIdList[0];
                if (this.name != 'checkOutTransaction' && this.name != 'OutByEmployee') {
                    this.domain.header = {
                        ...this.domain.currentUserData
                    };
                    this.domain.requestingEmployee = angular.copy(this.domain.currentUserData);
                }
            }
        });
    }

    getRequestEmployee($event) {
        console.log($event);
        if (this.domain.header.loginId) {
            if (this.domain.stateChanging) {
                return;
            } else if (this.domain.header.loginId == null || this.domain.header.loginId == "") {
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
                this.checkOutTransactionService.getLoginIdList(params).then(data => {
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
        angular.element('#checkOutTransactionRequestEmployee').focus();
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
                if (this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.VALIDATION) {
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

        this.checkOutTransactionService.validatePassword(params).then(data => {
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
                    angular.element('#checkOutTransactionRequestEmployee').focus();
                });
            }
        });
    }

    closePasswordValidationModal() {
        angular.element("#authenticationModal").modal("hide");
        angular.element('#checkOutTransactionRequestEmployee').focus();
    }

    // // common tree list functions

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
            console.log("event=", event);
            let selectedRows = [];
            if (this.canCheckInPartialTransaction() && event.currentDeselectedRowKeys.length && event.currentSelectedRowKeys.length == 0) {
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
        };
        treeListConfig.onRowClick = (row) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.currentSelectedKey = row.data.toolNum;
                this.currentSelectedRecord = angular.copy(row.data);

                // if(this.currentSelectedRecord && this.currentSelectedRecord.outMtsn) {
                //     let getOutMtsnParams = {
                //         "moduleType":   "GT",
                //         "rStatus":      "A",
                //         "mtsn":         this.currentSelectedRecord.outMtsn,
                //         "businessUnit": this.currentSelectedRecord.businessUnit
                //     };

                //     this.checkOutTransactionService.getMemoText(getOutMtsnParams).then( data => {
                //          if(data.message) {
                //             let warningMessage = this.getVariMessage(data.message);
                //             this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                //          } else {
                //             $('#checkInTransactionMemo1').html(data.memoHtml);
                //          }
                //         });
                // }
            }
        };
        return treeListConfig;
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
                this.removeTransactionFromCheckOut();
            }
        });
    }

    removeTransactionFromCheckOut() {
        if (this.domain.screenName == 'OutByEmployee') {
            this.domain.employeeCheckedOutList = this.domain.employeeCheckedOutList.concat(this.domain.selectedRows);
            for (var i = 0; i < this.domain.employeeCheckedOutList.length; i++) {
                this.domain.employeeCheckedOutList[i].locationCode = this.domain.outByEmployeeInfo.locationCode;
            }
        }
        let toolList = this.domain.selectedRows.map(row => row.toolNum);
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.domain.employeeCheckedOutList = this.domain.employeeCheckedOutList.filter(row => !toolList.includes(row.toolNum));
        this.domain.selectedRows = [];
        this.currentSelectedKey = null;
        this.generateTree();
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
        if (this.name != 'checkOutTransaction') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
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
                "toolNum":      this.domain.header.toolNum,
                "gtype":        this.userData.gtData.gtype,
                "stockRoom":    this.userData.gtData.stockRoom,
                "businessUnit": this.userData.businessUnit,
                "statusList":   this.domain.statusList
            };
            let transactionPromise = this.validateAssetNumberWithStatus(params);

            if (transactionPromise) {
                transactionPromise.then(data => {
                    if (data.message) {
                        this.showWarningMessage(this.vari[0][data.message] ? this.vari[0][data.message] : data.message);
                    } else if (data.gtMasterList && data.gtMasterList.length > 0) {
                        this.domain.transactionTreeData = data.gtMasterList ? data.gtMasterList[0] : [];
                        this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
                        this.setCheckOutCommentsAccessByScreen(true);
                    }
                });
            }
        }
    }

    validateAssetNumberWithStatus(params) {
        return this.checkOutTransactionService.validateAssetNumberWithStatus(params);
    }

    // updateCommentsWithHtml() {
    //     let commentsText = "";
    //     if (this.domain.screenName == "OutToSupplier") {
    //         commentsText = $("#checkOutSupplierComments").html();
    //         this.domain.outToSupplierInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     } else if (this.domain.screenName == "OutToTransfer") {
    //         commentsText = $("#checkOutTransferComments").html();
    //         this.domain.outToTransferInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     } else if (this.domain.screenName == "OutByEmployee") {
    //         // commentsText = this.domain.outByEmployeeInfo.commentsText;
    //         // this.domain.outByEmployeeInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     } else if (this.domain.screenName == "OutToCustomer") {
    //         commentsText = $("#checkOutCustomerComments").html();
    //         this.domain.outToCustomerInfo.commentsText = this.removeHeadAndBodyTagsFromHTML(commentsText);
    //     }
    // }

    checkOutTransactionData(warningAccepted = [], contDespiteFails = false, assetValidationAccepted = false) {
        // TODO: Client side validation needed for requirement WR-VII-JW-0095.05 - 06
        // let commentsText = $('#checkInTransactionMemo2').html();
        // this.domain.selectedRows = this.domain.selectedRows.map(item => {
        //     item.commentInText = commentsText;
        //     item.inDate = this.transactionDate;
        //     return item;
        // })
        if (this.isScreenDataValid()) {
            // this.updateCommentsWithHtml();
            if (this.domain.screenName == "OutByEmployee" &&  this.domain.outByEmployeeInfo.workOrder) {
                this.dataService.addMRUEntry( "workOrderMRU", this.domain.outByEmployeeInfo.workOrder);
            }
            if (this.domain.screenName == "OutByEmployee" &&  this.domain.outByEmployeeInfo.workCenter) {
                this.dataService.addMRUEntry( "workCenterMRU", this.domain.outByEmployeeInfo.workCenter);
            }
            if (this.domain.screenName == "OutToSupplier" &&  this.domain.outToSupplierInfo.supplier) {
                this.dataService.addMRUEntry( "supplierMRU", this.domain.outToSupplierInfo.supplier);
            }
            if (this.domain.screenName == "OutToCustomer" &&  this.domain.outToCustomerInfo.customer) {
                this.dataService.addMRUEntry( "customerNumberMRU", this.domain.outToCustomerInfo.customer);
            }
            let params = {
                "transactionToolList":     this.domain.selectedRows.map(row => row.toolNum),
                "gtType":                  this.userData.gtData.gtype,
                "stockRoom":               this.userData.gtData.stockRoom,
                "employee":                this.domain.header.loginId,
                "warningAccepted":         warningAccepted,
                "businessUnit":            this.userData.businessUnit,
                "employeeScreenInfo":      this.domain.screenName == "OutByEmployee" ? this.domain.outByEmployeeInfo : null,
                "supplierScreenInfo":      this.domain.screenName == "OutToSupplier" ? this.domain.outToSupplierInfo : null,
                "customerScreenInfo":      this.domain.screenName == "OutToCustomer" ? this.domain.outToCustomerInfo : null,
                "transferScreenInfo":      this.domain.screenName == "OutToTransfer" ? this.domain.outToTransferInfo : null,
                "continueCheckOut":        contDespiteFails,
                "assetValidationAccepted": assetValidationAccepted
            };

            let response = this.checkOutTransactionDataResponse(params);
            if (response) {
                response.then(data => {
                    if (data.message) {
                        this.showWarningMessage(data.message);
                    } else if (!this.objectIsEmpty(data.failsList)) {
                        this.validateCheckOutServerSide(data.failsList);
                    } else if (data.checkedOutToolMessageList && data.checkedOutToolMessageList.length > 0 )  {
                        this.displayCheckoutToolMessage(data);
                    } else if (data.failedToolListForPreventValid && data.failedToolListForPreventValid.length > 0) {
                        this.handleFailedToolValidation(data.failedToolListForPreventValid);
                        this.removeCheckedOutTools(data.failedToolListForPreventValid);
                    } else {
                        if (this.domain.screenName == "OutByEmployee") {
                            let tools = this.domain.selectedRows.map(function(item) {
                                return item.toolNum;
                            });
                            this.domain.toolListForLabelPrinting.push(...tools);
                        }
                        this.removeTransactionFromCheckOut();
                        if (data.dateSent && data.dateOfExpectedReturn) {
                            this.domain.transactionDate = this.frmtDateToDateWithoutTime(data.dateSent);
                            this.domain.dateOfExpectedReturn = this.frmtDateToDateWithoutTime(data.dateOfExpectedReturn);
                        }
                        this.resetScreenData(this.domain.originalTreeListData.length > 0);
                    }
                });
            }
        }
    }

    displayCheckoutToolMessage(data) {
        this.checkOutDataResponse = data;
        this.generateMessageAndDisplay(data.checkedOutToolMessageList, "message");
        angular.element("#checkedOutToolMessageModal").modal("show");
    }

    checkOutToolMessageClickOk() {
        if (this.checkOutDataResponse.failedToolListForPreventValid && this.checkOutDataResponse.failedToolListForPreventValid.length > 0) {
            this.handleFailedToolValidation(this.checkOutDataResponse.failedToolListForPreventValid);
            this.removeCheckedOutTools(this.checkOutDataResponse.failedToolListForPreventValid);
        } else {
            this.removeTransactionFromCheckOut();
            this.resetScreenData();
        }
    }

    removeCheckedOutTools(failToolObjList) {
        let toolsFailedList = failToolObjList.map(row => row.toolNum);
        if (this.domain.screenName == "OutByEmployee") {
            let checkedOutTools = this.domain.originalTreeListData
                .filter(row => !toolsFailedList.includes(row.toolNum))
                .map(function(row) {
                    return row.toolNum;
                });
            this.domain.toolListForLabelPrinting.push(...checkedOutTools);
        }
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => toolsFailedList.includes(row.toolNum));
        this.domain.selectedRows = angular.copy(this.domain.originalTreeListData);
        this.currentSelectedKey = this.domain.selectedRows ? this.domain.selectedRows[0].toolNum : "";
        this.generateTree();
    }

    isScreenDataValid() {
        let isValid = true;
        if ( this.domain.screenName == "OutByEmployee") {
            isValid = this.validateEmployeeScreenInfo();
        } else if (this.domain.screenName == "OutToSupplier") {
            isValid = this.validateSupplierScreenInfo();
        } else if (this.domain.screenName == "OutToCustomer") {
            isValid = this.validateCustomerScreenInfo();
        } else if ( this.domain.screenName == 'OutToTransfer') {
            isValid = this.validateTransferScreenInfo();
        }
        return isValid;
    }

    validateEmployeeScreenInfo() {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (this.domain.gtSetup.allowNullDateOfReturn == 'F' && !this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI) {
            this.showWarningMessage(this.vari[0].PLEASE_ENTER_DATE_OF_EXPECTED_RETURN);
            return false;
        }
        this.domain.outByEmployeeInfo.dateTaken = this.dateToFrmtDateDetailed(this.domain.outByEmployeeInfo.dateTakenForUI);
        this.domain.outByEmployeeInfo.dateOfExpectedReturn = this.dateToFrmtDateDetailed(this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI);
        return true;
    }

    validateSupplierScreenInfo() {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (this.domain.gtSetup.allowNullDateOfReturn == 'F' && !this.domain.outToSupplierInfo.dateOfExpectedReturnForUI) {
            this.showWarningMessage(this.vari[0].PLEASE_ENTER_DATE_OF_EXPECTED_RETURN);
            return false;
        } else if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' && !this.domain.outToSupplierInfo.siteCode) {
            this.showWarningMessage(this.vari[0].PLEASE_ENTER_SITE_CODE);
            return false;
        } else if ((this.domain.gtSetup.poValidate == 'V' || this.domain.gtSetup.poValidate == 'L') && (!this.domain.outToSupplierInfo.poNumber || !this.domain.outToSupplierInfo.poLineNumber)) {
            this.showWarningMessage(this.vari[0].PLEASE_ENTER_VALID_PO_NUMBER_AND_PO_LINE_NUMBER_COMBINATION);
            return false;
        }
        this.domain.outToSupplierInfo.activateSuppBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode;
        this.domain.outToSupplierInfo.dateOfShipperDocument = this.frmtDateDetailedToDate(this.domain.outToSupplierInfo.dateOfShipperDocumentForUI);
        this.domain.outToSupplierInfo.dateSent = this.frmtDateDetailedToDate(this.domain.outToSupplierInfo.dateSentForUI);
        this.domain.outToSupplierInfo.dateOfExpectedReturn = this.frmtDateDetailedToDate(this.domain.outToSupplierInfo.dateOfExpectedReturnForUI);
        return true;
    }

    validateCustomerScreenInfo() {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (!this.domain.outToCustomerInfo.customer) {
            this.showWarningMessage(this.vari[0].WARRING_PLEASE_ENTER_CUSTOMER);
            return false;
        } else if (this.domain.gtSetup.allowNullDateOfReturn === "F" && !this.domain.outToCustomerInfo.dateOfExpectedReturnForUI) {
            this.showWarningMessage(this.getVariMessage("PLEASE_ENTER_DATE_OF_EXPECTED_RETURN")).then(()=>{
                this.doFocus("dateOfExpectedReturnForUI");
            });
            return false;
        }
        this.domain.outToCustomerInfo.dateOfShipperDocument = this.frmtDateDetailedToDate(this.domain.outToCustomerInfo.dateOfShipperDocumentForUI, true);
        this.domain.outToCustomerInfo.dateSent = this.frmtDateDetailedToDate(this.domain.outToCustomerInfo.dateSentForUI, true);
        this.domain.outToCustomerInfo.shipperAuthDate = this.frmtDateDetailedToDate(this.domain.outToCustomerInfo.shipperAuthDateForUI, true);
        this.domain.outToCustomerInfo.dateOfExpectedReturn = this.frmtDateDetailedToDate(this.domain.outToCustomerInfo.dateOfExpectedReturnForUI, true);
        return true;
    }

    validateTransferScreenInfo() {
        if (!this.validateLoginIdFieldWhenCheckingOut()) {
            return false;
        } else if (!this.domain.outToTransferInfo.newToolType || !this.domain.outToTransferInfo.newStockRoom) {
            this.showWarningMessage(this.vari[0].PLEASE_SELECT_TOOL_TYPE_STOCK_ROOM);
            return false;
        } else if (this.domain.outToTransferInfo.newStockRoom == this.userData.gtData.stockRoom && this.domain.outToTransferInfo.newToolType == this.userData.gtData.gtype ) {
            this.showWarningMessage(this.vari[0].PLEASE_SELECT_DIFFERENT_STOCK_ROOM);
            return false;
        }
        this.domain.outToTransferInfo.dateTransferOut = this.frmtDateDetailedToDate(this.domain.outToTransferInfo.dateTransferOutForUI, true);
        return true;
    }

    validateLoginIdFieldWhenCheckingOut() {
        if (!this.domain.header.loginId) {
            if (this.domain.gtSetup.employeeValidateTrans == 'T' || this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.VALIDATION || this.domain.gtSetup.employeeValidate == this.enums.VALIDATION_TYPE.LOOKUP) {
                this.showWarningMessage('ENTER_VALID_LOGINID').then(res => {
                    this.invalidHeader();
                }).catch(err => {
                    this.invalidHeader();
                });

                return false;
            }
            return true;
        }
        return true;
    }

    validateCheckOutServerSide(fails) {
        let mapFieldToTools = [];
        let preventList = [];
        let recalcDate;
        this.newcalDueDate = null;
        this.recalcList = "";
        let preventToolList = [];
        this.fieldLabels = {
            "locationCode":        this.vari[0].LOCATION_CODE,
            "workOrder":           this.vari[0].WORK_ORDER,
            "project":             this.vari[0].PROJECT,
            "contract":            this.vari[0].CONTRACT,
            "programCode":         this.vari[0].PROJECT_TO_PROGRAM_RELATION, // since only validation for program code is relation with project
            "supplier":            this.vari[0].SUPPLIER,
            "supplierAndSiteCode": this.vari[0].SUPPLIER_SITE_COMBINATION,
            "supplierAndPoNum":    this.vari[0].SUPPLIER_PO_NUM_RELEASE_NUM_PO_LINE_NUM_COMBINATION,
            "supplierToolManf":    this.vari[0].SUPPLIER_LIMITED_TO_TOOL_MANF,
            "customer":            this.vari[0].CUSTOMER,
            "owningContract":      this.vari[0].OWNING_CONTRACT,
            "recalculate":         this.vari[0].GT_MASTER_NEXT_CALIBRATION_WILL_BE_RECALCULATED,
            "recalculateDate":     this.vari[0].GT_MASTER_NEXT_CALIBRATION_WILL_BE_RECALCULATED_TO_DATE
        };
        // for (let tool in failsList) {
        //     let fails = failsList[tool];
        for (let field in fails) {
            if (fails[field] == this.enums.VALIDATION_TYPE.VALIDATION || fails[field] == this.enums.VALIDATION_TYPE.NULL_ALLOW) {
                if (!preventList.includes(field)) {
                    preventList.push(field);
                }
                // if (!preventToolList.includes(tool)) {
                //     preventToolList.push(tool);
                // }
                continue;
            }
            // if (!mapFieldToTools[field]) {
            //     mapFieldToTools[field] = [];
            // }
            mapFieldToTools.push(field);
            if (field == "recalculate") {
                if (fails[field].includes("%2")) {
                    recalcDate = fails[field].split('%2%');
                    this.recalcList = recalcDate[0];
                    this.newcalDueDate = recalcDate[1];
                } else {
                    this.recalcList = fails[field];
                }
            }
        }
        // }
        if (preventList.length) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            // this.showWarningMessage(message);
            this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            this.doFocus(preventList[0]);
            // this.deSelectRowsByKeys(preventToolList);
        } else if (mapFieldToTools.length) {
            let failList = mapFieldToTools;
            this.showNextWarningMessage(0, failList);
        }
    }

    doFocus (id) {
        if ( id ) { //set focus for validation.
            $( '#' + id).focus();
        }
    }

    showNextWarningMessage(index, failList, acceptedWarnings = []) {
        if (index == failList.length) {
            this.checkOutTransactionData(acceptedWarnings, true);
            return;
        }
        let field = failList[index];
        let message = "";
        if (field == "recalculate") {
            if (this.newcalDueDate != null) {
                message = this.fieldLabels["recalculateDate"];
                message = message.replace('%1%', this.recalcList);
                message = message.replace('%2%', this.newcalDueDate);
            } else {
                message = this.fieldLabels[field];
                message = message.replace('%1%', this.recalcList);
            }
        } else {
            message = this.getVariMessage('YES_NO_VARIABLE');
            message = message.replace('%1%', this.fieldLabels[field]);
        }
        this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                acceptedWarnings.push(field);
                this.showNextWarningMessage(index + 1, failList,  acceptedWarnings);
            } else {
                this.doFocus(failList[0]);
            }

            // this.deSelectRowsByKeys(mapFieldToTools[field]);
        });
    }

    deSelectRowsByKeys(keys = []) {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        treeList.deselectRows(keys);
    }

    checkOutTransactionDataResponse(params) {
        if (this.domain.screenName == "OutToSupplier") {
            return this.checkOutTransactionService.checkOutTransactionOutToSupplier(params);
        } else if (this.domain.screenName == "OutToTransfer") {
            return this.checkOutTransactionService.checkOutTransactionOutToTransfer(params);
        } else if (this.domain.screenName == "OutByEmployee") {
            return this.checkOutTransactionService.checkOutTransactionOutByEmployee(params);
        } else if (this.domain.screenName == "OutToCustomer") {
            return this.checkOutTransactionService.checkOutTransactionOutToCustomer(params);
        }
        return null;
    }

    convertStringToDateForListData(dateFields) {
        this.domain.originalTreeListData.forEach(row => {
            dateFields.forEach(field => {
                row[field] = row[field] ? this.frmtDateDetailedToDate(new Date(row[field]), true) : null;
            });
        });
    }

    findMultipleAsset() {
        angular.element('#assetNumberQuery').modal('show');
        let statusList = this.domain.statusList;
        let gtData = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true
        };
        openAssetNumberFindForm(this, true, gtData, {
            "statusList": [ ...statusList ]
        });
    }

    openAssetNumberFindFormModal() {
        angular.element('#assetNumberQuery').modal('show');
        let statusList = this.domain.statusList;
        let gtData = {
            "gtype":     this.userData.gtData.gtype,
            "stockRoom": this.userData.gtData.stockRoom,
            "readOnly":  true
        };
        openAssetNumberFindForm(this, false, gtData, {
            "statusList": [ ...statusList ]
        });
    }

    assetNumberFindFormGridClickOK(dataList, multiple) {
        if (multiple) {
            //TODO
            this.domain.transactionTreeData = dataList ? dataList : [];
            this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
            // let params = {
            //     "toolNumList":  dataList.map(row => row.toolNum),
            //     "gtype":        this.userData.gtData.gtype,
            //     "stockRoom":    this.userData.gtData.stockRoom,
            //     "businessUnit": this.userData.businessUnit
            // };
            // let transactionPromise = this.fetchTransactionData(params);

            // if (transactionPromise) {
            //     transactionPromise.then(data => {
            //         if (data.message) {
            //             this.showWarningMessage(data.message);
            //         } else {
            //             this.domain.transactionTreeData = data.transactionList ? data.transactionList : [];
            //             this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
            //         }
            //     });
            // }
        } else {
            this.domain.transactionTreeData = dataList ? dataList : [];
            this.$scope.$broadcast('GT_TRANSACTION_DATA_FETCHED');
        }
        this.setCheckOutCommentsAccessByScreen(true);
        angular.element('#assetNumberQuery').modal('hide');
        this.focusId('gtTransactionOutAssetNumber');
    }

    setCheckOutCommentsAccessByScreen(accessType) {
        if (this.domain.screenName == 'OutToSupplier') {
            this.domain.bySuppCommentEditable = accessType;
        } else if (this.domain.screenName == 'OutByEmployee') {
            this.domain.byEmpCommentEditable = accessType;
        } else if (this.domain.screenName == 'OutToCustomer') {
            this.domain.byCustCommentEditable = accessType;
        } else if (this.domain.screenName == 'OutToTransfer') {
            this.domain.byTransCommentEditable = accessType;
        }
    }

    // setCheckOutCommentDivAccess(id, accessType) {
    //     $("#" + id).attr('contenteditable', accessType);
    // }

    allowCreate() {
        return this.domain.header.toolNum && this.domain.header.toolNum.length;
    }

    allowCheckOut() {
        return !this.domain.recordEdited && this.domain.selectedRows.length;
    }

    allowCancelCheckOut() {
        return !this.domain.recordEdited && this.domain.originalTreeListData.length;
    }

    cancelCheckOutTransaction() {
        this.$scope.$broadcast('GT_CANCEL_TRANSACTION_CHECK_OUT');
        this.resetScreenData();
    }

    resetScreenData(commentEditable = false) {
        this.domain.byEmpCommentEditable = commentEditable;
        this.domain.bySuppCommentEditable = commentEditable;
        this.domain.byCustCommentEditable = commentEditable;
        this.domain.byTransCommentEditable = commentEditable;

        this.domain.outByEmployeeInfo = {};
        this.domain.outByEmployeeInfo.dateTakenForUI = this.domain.transactionDate;
        this.domain.outByEmployeeInfo.commentsText = "";
        this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;

        this.domain.outToSupplierInfo = {};
        this.domain.outToSupplierInfo.dateSentForUI = this.domain.transactionDate;
        this.domain.outToSupplierInfo.commentsText = "";
        this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;
        this.domain.outToSupplierInfo.poReleaseNum = 0;
        this.domain.supplierName = null;

        this.domain.outToCustomerInfo = {};
        this.domain.outToCustomerInfo.dateSentForUI = this.domain.transactionDate;
        this.domain.outToCustomerInfo.commentsText = "";
        this.domain.outToCustomerInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;
        this.domain.outToCustomerInfo.sendNotifToProgram = (this.domain.gtSetup && this.domain.gtSetup.sendProgramNotification == 'T') ? true : false;

        this.domain.outToTransferInfo = {};
        this.domain.outToTransferInfo.commentsText = "";
        this.domain.outToTransferInfo.tranferOutDateForUI = this.domain.transactionDate;
        this.$scope.$broadcast("GT_SCREEN_RESET");
    }

    getAssetStatusList() {
        if (!this.domain.statusList || this.domain.statusList.length == 0) {
            let checkOutStatusList = [ 'OE', 'OS', 'OC', 'TO' ];
            let params = {
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getAssetStatusList(params).then(data => {
                if (data.data.message) {
                    this.showWarningMessage(data.data.message);
                } else {
                    let allStatusCodeList = data.data.statusList ? data.data.statusList : [];
                    if (allStatusCodeList && allStatusCodeList.length) {
                        this.domain.statusObjList = allStatusCodeList.filter(row => !checkOutStatusList.includes(row.gtStatusCode) && row.preventTransChkOut == 'F');
                        this.domain.statusList = this.domain.statusObjList.map(row => row.gtStatusCode);
                    }
                }
            });
        }
    }

    // Check out Tool validation handling
    handleFailedToolValidation(failedToolList) {
        let preventToolList = [];
        this.warningToolFailedMsg = "";
        preventToolList = failedToolList ? failedToolList.filter(row => row.failureType == 'P') : [];
        if (preventToolList.length > 0) {
            this.generateMessageAndDisplay(preventToolList, "failureInfo");
            angular.element("#preventToolModal").modal("show");
        } else {
            preventToolList = failedToolList ? failedToolList.filter(row => row.failureType == 'M') : [];
            if (preventToolList.length > 0) {
                this.generateMessageAndDisplay(preventToolList, "failureInfo");
                angular.element("#yesNoToolModal").modal("show");
            }
        }
    }

    generateMessageAndDisplay(preventToolList, messageInfoProp) {
        this.warningToolFailedMsg = "";
        for (let elem of preventToolList) {
            this.warningToolFailedMsg = this.warningToolFailedMsg.concat(this.generateMessageBasedOnFailureInfo(elem, messageInfoProp));
        }
    }

    generateMessageBasedOnFailureInfo(toolInfoObj, messageInfoProp) {
        let message = "\n";
        switch (toolInfoObj[messageInfoProp]) {
            case "TOOL_DOES_NOT_EXIST":
                message = message.concat(this.vari[0].PLEASE_ENTER_VALID_ASSET_NUMBER.replace('%1%', toolInfoObj.toolNum));
                message = message.concat("\n ");
                break;
            case "CALIB_DUE_DATE_IS_PASS":
                message = message.concat(this.vari[0].ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_TRANSACT_ARE_DUE_FOR_CALIB_AND_OR_PM.replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.calibDueDate ? this.dateToFrmtDate(toolInfoObj.calibDueDate) : '' ).replace("%4%", toolInfoObj.pmDueDate ? this.dateToFrmtDate(toolInfoObj.pmDueDate) : ''));
                message = message.concat("\n ");
                break;
            case "FAILED_CALIB_INSP_STATUS":
                message = message.concat(this.vari[0].ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_CHECK_OUT_CALIB_INSP_STATUS_FAILED.replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || ""));
                message = message.concat("\n ");
                break;
            case "DOES_NOT_HAVE_SKILL":
                message = message.concat(this.vari[0].SKILL_LEVEL_REQUIRED_FOR_THIS_ASSET_HAS_NOT_BEEN_OBTAINED_OR_HAVE_EXPIRED_FOR_REQUESTING_EMP.replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.skillLevel));
                message = message.concat("\n ");
                break;
            case "TOOL_STATUS_PREVENT_CHECK_OUT":
                message = message.concat(this.vari[0].ASSET_ASSET_STATUS_IS_SET_TO_PREVENT_CHECKOUT.replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.assetStatus));
                message = message.concat("\n ");
                break;
            case "PART_OF_TEST_STATION":
                message = message.concat(this.vari[0].ONE_OR_MORE_ASSETS_THAT_YOU_ARE_ATTEMPTING_TO_CHECKOUT_ARE_PART_OF_A_TEST_STATION.replace('%1%', toolInfoObj.subToolNum).replace("%2%", toolInfoObj.subToolNumDesc || ""));
                message = message.concat("\n ");
                break;
            case "SUB_TOOLS_NOT_AT_SAME_STATUS":
                message = message.concat(this.vari[0].YOU_ARE_ATTEMPTING_TO_PROCESS_A_TRANSACTION_FOR_A_TEST_STATION_WHERE_ONE_OR_MORE_OF_TE_SUB_ASSETS_WILL_NOT_BE_INCLUDED_AS_THEY_ARE_NOT_AT_SAME_ASSET_STATUS.replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.assetStatus).replace("%4%", toolInfoObj.subToolNum).replace("%5%", toolInfoObj.subToolNumDesc).replace("%6%", toolInfoObj.subToolStatus));
                message = message.concat("\n ");
                break;
            case "NEXT_DUE_DATE_RECALCULATED_MESSAGE":
                message = message.concat(this.vari[0].NEXT_DUE_DATE_RECALCULATED_MESSAGE.replace('%1%', toolInfoObj.toolNum).replace("%2%", toolInfoObj.toolDesc || "").replace("%3%", toolInfoObj.assetStatus).replace("%4%", toolInfoObj.calibDueDate ? this.dateToFrmtDate(toolInfoObj.calibDueDate) : '').replace("%5%", toolInfoObj.newCalibDueDate ? this.dateToFrmtDate(toolInfoObj.newCalibDueDate) : ''));
                message = message.concat("\n ");
                break;
            default:
                message =  message.concat("Asset Number: ").concat(toolInfoObj.toolNum).concat(" ").concat(toolInfoObj[messageInfoProp]);
                message = message.concat("\n ");
                break;
        }

        return message;
    }

    printLabel() {
        this.$scope.$broadcast('GT_TRANSACTION_PRINT_LABELS');
    }

    keypressOnAssetNumber(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.createRecord();
            this.domain.header.toolNum = "";
            this.focusId('gtTransactionOutAssetNumber');
        }
    }
}

export default CheckOutTransactionController;
