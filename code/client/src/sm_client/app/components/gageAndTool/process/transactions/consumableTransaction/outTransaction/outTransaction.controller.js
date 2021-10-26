// LINT_TAG 7D6E3531E2CE276D5CC040D28307B25732C3D08BC7D15BE11CB0558CF1BC0454
'use strict';

import $log from 'hlog';
import ConsumableTransactionController from '../consumableTransaction.controller';
import GridController from './../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions } from './../../../../../grid/grid.controller';
import { openLocationFindForm } from '../../../../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import { openWorkOrderFindForm } from '../../../../../common/workOrderFindForm/workOrderFindForm.controller';

class OutTransactionController extends ConsumableTransactionController {
    constructor(dataService, consumableTransactionDomain, outTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService) {
        super("outTransaction", dataService, consumableTransactionDomain, outTransactionService, $state, $q, $scope, $timeout, messageDialogBoxService);
        this.outTransactionService = outTransactionService;
        this.getCurrentLoggedInUserData();
        this.gridContainer = this.enums.CONSUMABLE_TRANSACTION_OUT_GRID_CONTAINER;
        this.gridGenericName = this.enums.CONSUMABLE_TRANSACTION_OUT_GENERIC_NAME;
        this.gridConfig = this.getListGridConfig();
        this.activate();
        let self = this;

        $scope.$on('TRANSACTIONS_ADDED', () => {
            self.transactionAdded = true;
            self.createMapSource();
            let dataGrid = getGridInstance(self.gridContainer);
            if (dataGrid) {
                dataGrid.selectAll();
            }
        });
    }

    activate() {
        this.firstLoad = true;
        this.domain.outInfo = {};
        this.domain.originalGridData = [];
        this.domain.currentSelectedRecord = null;
        this.createMapSource();
        if (this.isNullOrUndefined(this.domain.transactionDate)) {
            this.outTransactionService.getCurrentDBTime().then(data => {
                if (data.message) {
                    this.domain.transactionDate = new Date();
                } else {
                    this.domain.transactionDate = new Date(data.currentDate);
                    this.domain.outInfo.dateTaken = this.domain.transactionDate;
                }
            });
        } else {
            this.domain.outInfo.dateTaken = this.domain.transactionDate;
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

    deleteTransaction() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        selectedRows.forEach(row => {
            let index = this.domain.originalGridData.indexOf(row);
            if (index != -1) {
                this.domain.originalGridData.splice(index, 1);
            }
            index = this.domain.gridDataResults.indexOf(row);
            if (index != -1) {
                this.domain.gridDataResults.splice(index, 1);
            }
        });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    saveChanges() {
        if (this.isNullOrEmpty(this.domain.currentSelectedRecord.transQty)) {
            this.showWarningMessage("PLEASE_ENTER_POS_QTY").then(() => {
                this.doFocus('transQty');
            });
        } else if (this.domain.currentSelectedRecord.transQty > this.domain.currentSelectedRecord.qtyOnHand) {
            this.showWarningMessage("NO_QTY_AVAIL").then(() => {
                this.doFocus('transQty');
            });
        } else {
            this.domain.recordEdited = false;
            let index = this.domain.originalGridData.findIndex(row => row.itemNumber == this.domain.currentSelectedRecord.itemNumber);
            if (index != -1) {
                this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
            }
            index = this.domain.gridDataResults.findIndex(row => row.itemNumber == this.domain.currentSelectedRecord.itemNumber);
            if (index != -1) {
                this.domain.gridDataResults[index] = this.domain.currentSelectedRecord;
            }
            this.setRecord(this.domain.currentSelectedRecord);
            this.updateGridRow();
        }
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        this.domain.currentSelectedRecord = angular.copy(this.domain.originalGridRecord);
    }

    getListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.paging = {
            "pageSize": 8
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalGridData.length > 0) {
                if (this.firstLoad) {
                    this.firstLoad = false;
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && this.domain.currentSelectedRecord == null) {
                        this.setRecord(this.domain.gridDataResults[0]);
                    }
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
                    if (this.domain.currentRecordIndex >= 0 && !this.transactionAdded) {
                        this.updateGridRow();
                    } else {
                        this.transactionAdded = false;
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = this.isNewFilterOrSortApplied(this.filter, newFilter, this.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    this.filter = newFilter;
                    this.sortOptions = newSortOptions;
                    this.domain.mapSource.filter(this.filter ? this.filter : null);
                    this.domain.mapSource.sort(this.sortOptions ? this.sortOptions : null);
                    this.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        this.domain.gridDataResults = items;
                        this.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            this.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length > 0 && !this.domain.recordEdited) {
                this.setRecord(e.selectedRowsData[0]);
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.gridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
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

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'itemNumber',
                "caption":   lang.CONSUMABLE_ITEM
            },
            {
                "alignment": 'center',
                "dataField": 'itemDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'transQty',
                "caption":   lang.TRANSACTION_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'qtyOnHand',
                "caption":   lang.QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'transStatus',
                "caption":   lang.TRANSACTION_STATUS
            }
        ];
        return columns;
    }

    openLocationFindForm() {
        angular.element("#locationQuery").modal('show');
        openLocationFindForm(this);
    }

    locationFindFormGridClickOK(rows) {
        angular.element("#locationQuery").modal('hide');
        if (rows && rows.length > 0) {
            this.domain.outInfo.location = rows[0].locateCode;
        }
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(rows) {
        angular.element('#projectQuery').modal('hide');
        if (rows && rows.length > 0) {
            this.domain.outInfo.project = rows[0].project;
            this.domain.outInfo.contract = rows[0].contract;
        }
    }

    setContractFromProject() {
        if (!this.isNullOrEmptyString(this.domain.outInfo.project)) {
            let params = {
                "project":             this.domain.outInfo.project,
                "useProgramToProject": "F",
                "businessUnit":        this.userData.businessUnit
            };
            this.outTransactionService.getProjectList(params).then(data => {
                if (data.projectList && data.projectList.length > 0) {
                    this.domain.outInfo.contract = data.projectList[0].contract;
                }
            });
        }
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    contractFindFormGridClickOK(rows) {
        angular.element('#contractQuery').modal('hide');
        if (rows && rows.length > 0) {
            this.domain.outInfo.contract = rows[0].contract;
        }
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(row) {
        if (row) {
            this.domain.outInfo.workOrder = row.workOrder;
            this.domain.outInfo.project = row.project;
            this.domain.outInfo.contract = row.contract;
        }
    }

    setProjectAndContractFromWorkOrder() {
        if (!this.isNullOrEmptyString(this.domain.outInfo.workOrder)) {
            let params = {
                "workOrder":    this.domain.outInfo.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.outTransactionService.getWorkOrder(params).then(data => {
                if (data.workOrder) {
                    this.domain.outInfo.project = data.workOrder.project;
                    this.domain.outInfo.contract = data.workOrder.contract;
                }
            });
        }
    }

    getEditorConfig() {
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = !this.getEditAccess();
        editorConfig.bindingOptions = {
            "value":    'vm.domain.outInfo.comments',
            "disabled": 'false'
        };
        return editorConfig;
    }

    allowCheckOut() {
        let dataGrid = getGridInstance(this.gridContainer);
        let selectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        return !this.domain.recordEdited && selectedRows.length > 0;
    }

    cancelCheckOutTransaction() {
        this.domain.outInfo = {};
        this.domain.originalGridData = [];
        this.domain.currentSelectedRecord = null;
        this.domain.outInfo.dateTaken = this.domain.transactionDate;
        this.createMapSource();
    }

    checkOutTransactionData(warningAccepted = [], continueDespiteFails = false) {
        if (this.validateForCheckOut()) {
            let params = {
                ...this.domain.outInfo,
                "gtType":               this.userData.gtData.gtype,
                "stockRoom":            this.userData.gtData.stockRoom,
                "loginId":              this.domain.header.loginId,
                "warningAccepted":      warningAccepted,
                "businessUnit":         this.userData.businessUnit,
                "continueCheckOut":     continueDespiteFails,
                "gtInventoryTransList": this.domain.originalGridData
            };
            this.outTransactionService.checkOutConsumableTransaction(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else if (!this.objectIsEmpty(data.fails)) {
                    this.validateCheckOutServerSide(data.fails);
                } else {
                    this.cancelCheckOutTransaction();
                }
            });
        }
    }

    validateForCheckOut() {
        if (this.isNullOrEmptyString(this.domain.header.loginId)) {
            this.showWarningMessage('ENTER_VALID_LOGINID').then(() => {
                this.invalidHeader();
            });
            return false;
        } else {
            return true;
        }
    }

    validateCheckOutServerSide(fails) {
        let failList = [];
        let preventList = [];
        this.fieldLabels = {
            "location":  this.vari[0].LOCATION_CODE,
            "workOrder": this.vari[0].WORK_ORDER,
            "project":   this.vari[0].PROJECT,
            "contract":  this.vari[0].CONTRACT
        };
        for (let field in fails) {
            if (fails[field] == this.enums.VALIDATION_TYPE.VALIDATION || fails[field] == this.enums.VALIDATION_TYPE.NULL_ALLOW) {
                if (!preventList.includes(field)) {
                    preventList.push(field);
                }
            } else {
                failList.push(field);
            }
        }
        if (preventList.length > 0) {
            let message = this.getVariMessage('ENTER_VALID_VARIABLE');
            message = message.replace('%1%', preventList.map(field => this.fieldLabels[field]).join(', '));
            this.showWarningMessage(message).then(() => {
                this.doFocus(preventList[0]);
            });
        } else if (failList.length > 0) {
            this.showNextWarningMessage(failList);
        }
    }

    showNextWarningMessage(failList, acceptedWarnings = []) {
        if (failList.length == 0) {
            this.checkOutTransactionData(acceptedWarnings, true);
        } else {
            let field = failList[0];
            let message = message = this.getVariMessage('YES_NO_VARIABLE');
            message = message.replace('%1%', this.fieldLabels[field]);
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    failList.shift();
                    acceptedWarnings.push(field);
                    this.showNextWarningMessage(failList, acceptedWarnings);
                } else {
                    this.doFocus(failList[0]);
                }
            });
        }
    }
}

export default OutTransactionController;