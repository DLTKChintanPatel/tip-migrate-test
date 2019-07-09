// LINT_TAG CD920E37AC03140A084839ACA27C74EFA5A4F2CD4E42E2FEDFAA898582360252
'use strict';
import $log from 'hlog';
import ComponentController from './../../../components/components.controller';
import GridController from './../../grid/grid.controller';
import {
    getGridInstance
} from './../../grid/grid.controller';

import { openWorkOrderFindForm } from "../../common/workOrderFindForm/workOrderFindForm.controller";
import { openInventoryItemNumberFindForm } from '../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';
import { openAssetNumberFindForm } from './../../common/assetNumberFindForm/assetNumberFindForm.controller';

class TcmTransactionInController extends ComponentController {
    constructor(tcmTransactionInService, tcmTransactionInDomain, $timeout, messageDialogBoxService,
        dataService, $state, $q, $scope) {
        super('tcmTransactionIn', dataService, $state, $q, $scope);
        this.domain = tcmTransactionInDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tcmTransactionInService = tcmTransactionInService;
        this.vari = this.dataService.returnLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.visibleItems = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function () {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', () => {
            $log.info("OperationCodeController tip:logout");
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
        this.nextId = 1;
        this.transactionGridData = [];
        this.gridListContainer = this.enums.TCM_TRANSACTION_IN_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfig();
        this.screenReadOnly = this.getUserAccessTypeValue('TCMfrmTransactionIn998') == 'V';
        this.getInventoryStatusByStatusType();
        this.getAllocationStatusList();
        this.resetScreen();
    }

    getUserAccessTypeValue(key) {
        return this.userData.menuAccessMap[key] ? this.userData.menuAccessMap[key].accessType : "N";
    }

    getAllocationStatusList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        this.tcmTransactionInService.getAllocationStatusList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.allocationStatusList = data.data ? data.data.map(row => {
                    return row.allocStatus;
                }).sort() : [];
            }
        });
    }

    getInventoryStatusByStatusType() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.IN
        };
        this.tcmTransactionInService.getInventoryStatusByStatusType(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.inventoryStatusList = data.inventoryStatusList ? data.inventoryStatusList.map(row => {
                    return row.title;
                }).sort() : [];
            }
        });
    }

    //@Grid Methods
    setFocus(id) {
        this.$timeout(() => {
            $('#' + id).focus();
        }, 300);
    }

    resetScreen() {
        this.transactionGridData = [];

        if (!this.currentRecord) {
            this.currentRecord = {};
            this.currentRecord.transactionType = 'Inventory';
        }
        this.currentRecord = {
            ...this.currentRecord,
            "inventoryItemNumber": '',
            "inventoryStatus":     '',
            "toolNum":             '',
            "workOrder":           '',
            "allocationStatus":    '',
            "storageType":         '',
        };
        this.setFocusToMainField();
        this.currentSelectedRecord = {};
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.getGridColumns();
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 450;

        gridConfig.onRowClick = (e) => {
            this.currentSelectedRecord = e.data;
        };

        //Focus row in the grid, when visiting the tab
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);

            let grid = getGridInstance(this.gridListContainer);
            let visibleItems = grid.getDataSource().items();
            self.visibleItems = visibleItems;
            if (!self.visibleItems) {
                self.visibleItems = [];
            }
            if (this.objectIsEmpty(this.currentSelectedRecord)) {
                grid.selectRowsByIndexes(0);
                this.currentSelectedRecord = this.visibleItems[0];
                if (!this.currentSelectedRecord) {
                    this.currentSelectedRecord = {};
                }
            } else {
                grid.selectRows([ this.currentSelectedRecord ]);
            }
        };
        return gridConfig;
    }

    getGridColumns() {
        let lang = this.vari[0];
        let columns = [ {
            "alignment": 'center',
            "dataField": 'parentWorkOrder',
            "caption":   lang.WORK_ORDER,
            "visible":   false
        },
        {
            "alignment": 'center',
            "dataField": 'workOrder',
            "caption":   lang.CHILD_WORK_ORDER,
            "visible":   false
        },
        {
            "alignment": 'center',
            "dataField": 'allocationStatus',
            "caption":   lang.ALLOCATION_STATUS,
            "visible":   false
        },
        {
            "alignment": 'center',
            "dataField": 'inventoryItemNumber',
            "caption":   lang.INVENTORY_ITEM_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'inventoryStatus',
            "caption":   lang.INVENTORY_STATUS
        },
        {
            "alignment": 'center',
            "dataField": 'partNumber',
            "caption":   lang.PART_NUMBER
        },
        {
            "alignment": 'center',
            "dataField": 'partDesc',
            "caption":   lang.DESCRIPTION
        },
        {
            "alignment": 'center',
            "dataField": 'lotCode',
            "caption":   lang.LOT_CODE
        },
        {
            "alignment": 'center',
            "dataField": 'container',
            "caption":   lang.CONTAINER
        },
        {
            "alignment":    'center',
            "dataField":    'shelfLifeExpirationDate',
            "caption":      lang.SHELF_EXPIRATION_DATE,
            "allowEditing": false,
            "format":       'MM/dd/yyyy hh:mm',
            "dataType":     'date'
        },
        {
            "alignment": 'center',
            "dataField": 'remainingRoomMinutes',
            "caption":   lang.REMAINING_ROOM_MINUTES
        },
        {
            "alignment": 'center',
            "dataField": 'preReleaseNumber',
            "caption":   lang.PRE_RELEASE_NUMBER
        },
        ];
        return columns;
    }

    //@API Calls

    submitTransactions() {
        if (this.currentRecord.inventoryStatus && (
            this.currentRecord.transactionType != 'WorkOrder' ||
                this.currentRecord.allocationStatus
        )) {
            let params = {
                "inventoryList":    this.transactionGridData,
                "inventoryStatus":  this.currentRecord.inventoryStatus,
                "allocationStatus": this.currentRecord.allocationStatus,
                "toolNum":          this.currentRecord.toolNum,
                "businessUnit":     this.userData.businessUnit,
                "transactionType":  this.currentRecord.transactionType,
                "storageType":      this.currentRecord.storageType,
            };
            this.tcmTransactionInService.saveTcmTransactionInRecord(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    if (data.transactionSnList) {
                        this.printSheetList(data.transactionSnList);
                    }
                    this.resetScreen();
                }
            });
        }
    }

    cancelTransactions() {
        this.resetScreen();
    }

    keydown(event, fieldName) {
        if (this.currentRecord[fieldName]) {
            if (event.keyCode == 13 || event.keyCode == 9) {
                if (this.currentRecord.transactionType == 'Inventory' && fieldName == 'inventoryItemNumber') {
                    this.reloadForInventoryItemNumber();
                } else if (this.currentRecord.transactionType == 'WorkOrder' && fieldName == 'workOrder') {
                    this.reloadForWorkOrder();
                }
            }
        }
    }

    canSubmit() {
        return this.screenReadOnly == false && this.transactionGridData && this.transactionGridData.length &&
            this.currentRecord.inventoryStatus &&
            (this.currentRecord.transactionType != 'WorkOrder' || this.currentRecord.allocationStatus);
    }

    openInventoryItemNumberFindForm() {
        openInventoryItemNumberFindForm(this);
    }

    selectInventoryItemNumberFind(data) {
        this.currentRecord.inventoryItemNumber = data.inventoryItemNumber;
    }

    clearInventoryItemNumber() {
        this.currentRecord.inventoryItemNumber = '';
    }

    showWarningMessage(msg, errorValue) {
        if (errorValue) {
            msg = this.getVariMessage(msg).split('%1%').join(errorValue);
        }
        return this.messageDialogBoxService.show(this.getVariMessage(msg), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    setFocusToMainField() {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.setFocus('tcm-itemnumber');
        } else {
            this.setFocus('tcm-workorder');
        }
    }

    reloadForInventoryItemNumber() {
        let params = {
            "inventoryItemNumber": this.currentRecord.inventoryItemNumber,
            "businessUnit":        this.userData.businessUnit,
            "transactionType":     this.currentRecord.transactionType
        };
        this.fetchTransactionList(params);
    }

    reloadForWorkOrder() {
        let params = {
            "workOrder":       this.currentRecord.workOrder,
            "businessUnit":    this.userData.businessUnit,
            "transactionType": this.currentRecord.transactionType
        };
        this.fetchTransactionList(params);
    }

    fetchTransactionList(params) {
        return this.tcmTransactionInService.getInventoryRecordForTransactionIn(params)
            .then(data => {
                if (data.message && !data.takeConfirmation) {
                    this.showWarningMessage(data.message, data.errorValue).then(res => {
                        this.setFocusToMainField();
                    });
                } else if (data.message && data.takeConfirmation) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                        if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.appendGridData(data.inventoryList);
                        } else {
                            this.setFocusToMainField();
                        }
                    });
                } else {
                    this.appendGridData(data.inventoryList);
                }
            });
    }

    appendGridData(data) {
        if (this.currentRecord.transactionType == 'Inventory') {
            this.currentRecord.inventoryItemNumber = '';
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = this.transactionGridData.findIndex(transaction => transaction.inventoryItemNumber == row.inventoryItemNumber);
                if (findIndex == -1) {
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-itemnumber');
        } else if (this.currentRecord.transactionType == 'WorkOrder') {
            this.currentRecord.workOrder = '';
            let clonedTransactionGridData = angular.copy(this.transactionGridData);
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = clonedTransactionGridData.findIndex(transaction =>
                    transaction.inventoryItemNumber == row.inventoryItemNumber &&
                    transaction.workOrder == row.workOrder);
                if (findIndex == -1) {
                    this.transactionGridData.push(row);
                }
            });
            this.setFocus('tcm-workorder');
        }
    }

    deleteRecord() {
        this.transactionGridData = this.transactionGridData.filter(row => row != this.currentSelectedRecord);
        this.currentSelectedRecord = {};
    }

    inventoryStatusChanged() {

    }

    valueChanged(event, fieldName) {
        if (fieldName == 'transactionType') {
            if (this.currentRecord.transactionType == 'Inventory') {
                this.currentRecord.workOrder = '';
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.columnOption('workOrder', 'visible', false);
                dataGrid.columnOption('parentWorkOrder', 'visible', false);
                dataGrid.columnOption('allocationStatus', 'visible', false);
                this.setFocus('tcm-itemnumber');
            } else {
                this.currentRecord.inventoryItemNumber = '';
                let dataGrid = getGridInstance(this.gridListContainer);
                dataGrid.columnOption('workOrder', 'visible', true);
                dataGrid.columnOption('parentWorkOrder', 'visible', true);
                dataGrid.columnOption('allocationStatus', 'visible', true);
                this.setFocus('tcm-workorder');
            }
        }
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(data) {
        this.currentRecord.workOrder = data.workOrder;
        angular.element('#WorkOrderFind').modal('hide');
    }

    clearWorkOrder() {
        this.currentRecord.workOrder = '';
    }

    allocationStatusChanged() {

    }

    ///
    prevRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    nextRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1 && currentRecordIndex < this.visibleItems.length - 1) {
            currentRecordIndex++;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    firstRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1) {
            currentRecordIndex = 0;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    lastRecord() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        if (this.visibleItems && this.visibleItems.length > 1) {
            currentRecordIndex = this.visibleItems.length - 1;
            this.setRecord(this.visibleItems[currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.currentSelectedRecord = record;
    }

    canDelete() {
        return !this.objectIsEmpty(this.currentSelectedRecord);
    }

    allowNext() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        return !this.recordEdited && this.visibleItems.length && currentRecordIndex != -1 && currentRecordIndex != this.visibleItems.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.visibleItems.indexOf(this.currentSelectedRecord);
        return !this.recordEdited && this.visibleItems.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    splitItem() {
        this.splitQuantity = 0;
        angular.element('#splitModal').modal('show');
    }

    splitItemOk() {
        if (this.splitQuantity > 1) {
            let params = {
                "inventoryItemNumber": this.currentSelectedRecord.inventoryItemNumber,
                "splitNumber":         this.splitQuantity,
                "businessUnit":        this.userData.businessUnit
            };
            this.tcmTransactionInService.splitInventoryItemTransactionIn(params).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.deleteRecord();
                    this.appendGridData(data.inventoryList);
                    angular.element('#splitModal').modal('hide');
                    if (data.transactionSnList) {
                        this.printSheetList(data.transactionSnList);
                    }
                }
            });
        }
    }

    canSplit() {
        return this.screenReadOnly == false && this.currentRecord.transactionType == 'Inventory' && !this.objectIsEmpty(this.currentSelectedRecord) && this.transactionGridData.length;
    }

    printSheetList(transactionSnList, index = 0) {
        if (index < transactionSnList.length) {
            this.printSheet(transactionSnList[index]).then(() => {
                this.printSheetList(transactionSnList, index + 1);
            });
        }
    }

    printSheet(transactionSn) {
        let params = {
            "transactionSn": transactionSn,
            "businessUnit":  this.userData.businessUnit
        };
        return new Promise((resolve, reject) => {
            this.dataService.printTcmBondingMaterialInfo(params)
                .then(result => {
                    var contentDispositionHeader = result.headers('Content-Disposition');
                    var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                    var file = new Blob([ result.data ], { "type": 'application/pdf' });
                    let dllink = document.createElement('a');
                    dllink.href = window.URL.createObjectURL(file);
                    dllink.setAttribute("download", fileName);
                    document.body.appendChild(dllink);
                    dllink.click();
                    document.body.removeChild(dllink);
                });
        });
    }

    openAssetNumberFindForm() {
        openAssetNumberFindForm(this);
        angular.element('#assetNumberQuery').modal('show');
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            this.currentRecord.toolNum = rows[0].toolNum;
            this.currentRecord.storageType = rows[0].storageType;
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    readFromBarcode(barCodeString) {
        let inventoryItemNumberInput = document.getElementById('tcm-itemnumber');
        if (inventoryItemNumberInput === document.activeElement && barCodeString.startsWith("PN:")) {
            var codeEntries = barCodeString.split(';');
            inventoryItemNumberInput.value = null;
            var isCarriageReturn = barCodeString.slice(-1) === '\n';
            var i = 0;
            for (i = 0; i < codeEntries.length; i++) {
                if (codeEntries[i].startsWith('INV:') || codeEntries[i].startsWith(' INV:')) {
                    codeEntries[i] = codeEntries[i].trim();
                    inventoryItemNumberInput.value = codeEntries[i].substring(4);
                    if (isCarriageReturn) {
                        this.setFocus('tcm-itemnumber');
                    }
                }
            }
        }
    }
}

export default TcmTransactionInController;
