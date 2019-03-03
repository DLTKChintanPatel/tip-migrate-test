// LINT_TAG 14C5C8597BBAB3670C6E5AD35F32825D18DB64EC8FF2B1B0838826413D98FF49
'use strict';
import $log from 'hlog';
import ComponentController from '../../../../components.controller';
import TreeListController from "../../../../treeList/treeList.controller";
import {
    getTreeListInstance
} from "../../../../treeList/treeList.controller";
import {openLoginIdFindForm} from '../../../../common/loginIdFindForm/loginIdFindForm.controller';

class CheckInTransactionController extends ComponentController {
    constructor(name, checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super(name, dataService, $state, $q, $scope);
        this.domain = checkInTransactionDomain;
        this.Scope = $scope.vm;
        this.$stateParams = $stateParams;
        this.$scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.checkInTransactionService = checkInTransactionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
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
        this.header = {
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
        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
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
            case "unloadHandler":
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                break;
        }
        return doLogout;
    }

}

export default CheckInTransactionController;
