// LINT_TAG 8FF69776750F916121CA13F977D9747FDFA755A24ECFCC29863AC642FC95ED5
'use strict';
import $log from 'hlog';
import ComponentController from './../../../components/components.controller';
import GridController from './../../grid/grid.controller';
import JsBarcode from 'jsbarcode';

import {
    getGridInstance
} from './../../grid/grid.controller';

import { openWorkOrderFindForm } from "../../common/workOrderFindForm/workOrderFindForm.controller";
import { openInventoryItemNumberFindForm } from '../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';

class TcmTransactionOutController extends ComponentController {
    constructor(tcmTransactionOutService, tcmTransactionOutDomain, $timeout, messageDialogBoxService,
        dataService, $state, $q, $scope) {
        super('tcmTransactionOut', dataService, $state, $q, $scope);
        this.domain = tcmTransactionOutDomain;
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.tcmTransactionOutService = tcmTransactionOutService;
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
        this.screenReadOnly = this.getUserAccessTypeValue('TCMfrmTransactionOut998') == 'V';
        this.transactionGridData = [];
        this.gridListContainer = this.enums.TCM_TRANSACTION_OUT_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfig();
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
        this.tcmTransactionOutService.getAllocationStatusList(params).then(data => {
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
            "statusType":   this.enums.INVENTORY_STATUS_TYPES.OUT
        };
        this.tcmTransactionOutService.getInventoryStatusByStatusType(params).then(data => {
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
        this.$timeout(()=>{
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
            "locationCode":        '',
            "workOrder":           '',
            "allocationStatus":    '',
            "partNumber":          ""
        };
        this.setFocusToMainField();
        this.currentSelectedRecord = {};
        this.pnList = [];
    }

    updateFocusedRow(row) {
        if (this.visibleItems.length > 0) {
            this.currentSelectedListRecord = row;
            this.currentListRecordIndex = this.visibleItems.indexOf(row);
            let dataGrid = getGridInstance(this.gridListContainer);
            dataGrid.selectRows(row, false);
            let index = this.currentListRecordIndex;
            //Calculate Button State
            this.disabled = {
                "First":  index == 0,
                "Prev":   index == 0,
                "Next":   index == (this.visibleItems.length - 1),
                "Last":   index == (this.visibleItems.length - 1),
                "Delete": false,
            };
        } else {
            this.disabled = {
                "First":  true,
                "Prev":   true,
                "Next":   true,
                "Last":   true,
                "Delete": true,
            };
        }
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
        let columns = [
            {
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
                "locationCode":     this.currentRecord.locationCode,
                "businessUnit":     this.userData.businessUnit,
            };
            this.tcmTransactionOutService.saveTcmTransactionOutRecord(params).then(data => {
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
        return this.transactionGridData && this.screenReadOnly == false  && this.transactionGridData.length &&
            this.currentRecord.inventoryStatus &&
            (this.currentRecord.transactionType != 'WorkOrder' || this.currentRecord.allocationStatus);
    }

    openInventoryItemNumberFindForm() {
        openInventoryItemNumberFindForm(this);
    }

    selectInventoryItemNumberFind(data) {
        this.currentRecord.inventoryItemNumber = data.inventoryItemNumber;
        this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber);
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
        this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber).then(data =>{
            if (this.currentRecord.partNumber) {
                let params = {
                    "inventoryItemNumber": this.currentRecord.inventoryItemNumber,
                    "businessUnit":        this.userData.businessUnit,
                    "transactionType":     this.currentRecord.transactionType,
                    "partNumber":          this.currentRecord.partNumber
                };
                this.fetchTransactionList(params);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage("ENTER_VALID_PART_NUMBER"), this.enums.MESSAGE_DIALOG_BOX.OK).then(res =>{
                    this.setFocus('partNumberFld');
                });
            }
        });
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
        return this.tcmTransactionOutService.getInventoryRecordForTransactionOut(params)
            .then(data => {
                if (data.message && !data.takeConfirmation) {
                    this.showWarningMessage(data.message, data.errorValue).then(res => {
                        this.setFocusToMainField();
                        if (data.message == "THE_INVENTORY_STATUS_IS_SET_FOR_LAB_WORK_ONLY_AND_YOU_DO_NOT_HAVE_PERMISSION_TO_TRANSACT") {
                            this.currentRecord.inventoryItemNumber = "";
                        }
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
            this.currentRecord.partNumber = "";
            this.pnList = [];
            data.forEach(row => {
                row.id = this.nextId++;
                let findIndex = this.transactionGridData.findIndex(transaction => transaction.inventoryItemNumber == row.inventoryItemNumber && transaction.partNumber == row.partNumber);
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
                    transaction.inventoryItemNumber == row.inventoryItemNumber
                    && transaction.workOrder == row.workOrder);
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
        let that = this;
        return new Promise((resolve, reject) => {
            this.dataService.getTcmBondingMaterialInfo(params)
                .then(result => result.data)
                .then(data => {
                    if (data.message === null) {
                        that.labelData = data.data;
                        let dispositionMapping = {
                            "A": 'ACCEPT',
                            "O": 'SHORT_FORM_OPEN',
                            "R": 'REJECT',
                            "S": 'SCRAP',
                            "D": 'DESTROYED_IN_TEST'
                        };
                        let tempKey = dispositionMapping[that.labelData.receiverDisposition];
                        that.labelData.receiverDisposition = this.vari[0][tempKey] ? this.vari[0][tempKey] : tempKey;
                        let labelElement = angular.element('#bonding-material-label')[0];
                        let opt = {
                            "margin":   0,
                            "filename": that.labelData.workOrder + '.pdf',
                            "image":    {
                                "type":    'jpeg',
                                "quality": 1.0
                            },
                            "html2canvas": {
                                "scale": 2
                            },
                            "jsPDF": {
                                "unit":        'in',
                                "format":      [ 8.0, 11.0 ],
                                "orientation": 'portrait'
                            }
                        };

                        // Build PDF and output to new window
                        that.$timeout(() => {
                            JsBarcode("#bonding-material-barcode", this.labelData.inventoryItemNumber, {
                                "format": "CODE39"
                            });
                            html2pdf().set(opt).from(labelElement).toPdf()
                                .get('pdf').then(function (pdf) {
                                    pdf.autoPrint();
                                    window.open(pdf.output('bloburl'), '_blank');
                                    that.labelData = {};
                                    resolve();
                                });
                        });
                    } else {
                        resolve();
                    }
                });
        });
    }

    loadPn() {
        if (this.currentRecord.inventoryItemNumber) {
            this.getPnListByInventoryNumber(this.currentRecord.inventoryItemNumber);
        }
    }

    getPnListByInventoryNumber(inventoryNumber) {
        let params = {
            "inventory":    inventoryNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.tcmTransactionOutService.getPnListByInventoryNumber(params).then(data =>{
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.pnList = data.pnList || [];
                if (this.pnList.length == 1) {
                    this.currentRecord.partNumber = this.pnList[0];
                } else if (this.pnList.length == 0) {
                    this.currentRecord.partNumber = "";
                }
            }
        });
    }
}

export default TcmTransactionOutController;
