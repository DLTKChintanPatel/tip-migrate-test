// LINT_TAG 6CCE12402643548C47DBEA71E0924F985036CB738395C6D31F5D0CD2665F0891
'use strict';
import $log from 'hlog';
import ComponentController from '../../../components.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openInventoryItemNumberFindForm } from '../../../common/inventoryItemNumberFindForm/inventoryItemNumberFindForm.controller';

class MaterialAllocationController extends ComponentController {
    constructor(materialAllocationService, dataService, $state, materialAllocationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('materialAllocation', dataService, $state, $q, $scope);
        this.scope = $scope;
        this.upperGridContainer = 'upperGridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.materialAllocationService = materialAllocationService;
        this.domain = materialAllocationDomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.$timeout = $timeout;
        this.vari = this.dataService.returnLanguage();
        this.allocationStatusList = [];
        if (!this.vari) {
            this.initLanguage($timeout);
        }

        let self = this;
        $scope.$on('UPDATE_LANG', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });
        self.setAccess();
        self.init();
        self.upperGridConfig = self.getListUpperGridConfig(this);
        self.lowerGridConfig = self.getListLowerGridConfig(this);
    }

    openInventoryItemNumberFindForm() {
        openInventoryItemNumberFindForm(this);
    }
    selectInventoryItemNumberFind(data) {
        this.submitData.invItemNumber = data.inventoryItemNumber;
    }

    setAccess() {
        if (this.userData.menuAccessMap.TCMfrmMaterialAllocation998 && this.userData.menuAccessMap.TCMfrmMaterialAllocation998.accessType == 'E') {
            this.domain.isScreenReadOnly = false;
        } else {
            this.domain.isScreenReadOnly = true;
        }
    }

    init() {
        this.cancelAllChanges();
        this.getAllocationStatusList();
    }

    cancelAllChanges() {
        this.submitData = {};
        this.domain.currentUpperSelectedRecord = {};
        this.domain.currentLowerSelectedRecord = {};
        this.domain.upperGridData = [];
        this.domain.lowerGridData = [];
    }

    getListUpperGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.materialAllocationService.getUpperGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            this.domain.upperGridData = e.component.getVisibleRows().map(row => row.data);
            if (self.domain.upperGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.domain.currentUpperSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentUpperSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.domain.currentUpperSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentUpperSelectedRecord = e.component.getSelectedRowsData()[0];
            this.getLowerGridDataList();
        };

        gridConfig.onRowClick = (e) => {
        };
        return gridConfig;
    }

    getListLowerGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.materialAllocationService.getLowerGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;

        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 200;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            this.domain.lowerGridData = e.component.getVisibleRows().map(row => row.data);
            if (self.domain.lowerGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.domain.currentLowerSelectedRecord;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentLowerSelectedRecord = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(this.domain.currentLowerSelectedRecord, false);
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.domain.currentLowerSelectedRecord = e.component.getSelectedRowsData()[0];
            this.submitData.allocationStatus = this.domain.currentLowerSelectedRecord.allocationStatus;
            this.getExpireWarining(this.domain.currentLowerSelectedRecord);
        };

        gridConfig.onRowClick = (e) => {
        };
        return gridConfig;
    }

    getExpireWarining(record) {
        this.expireWarining = this.vari[0].WARNING_MATERIAL_WILL_EXPIRE_IN_LESS_THAN_HOURS;
        this.expireWarining = this.expireWarining.replace('%1%', record.selfLifeExpirationHours);
    }

    showWarningMessage(msg, decision) {
        return this.messageDialogBoxService.show(this.getVariMessage(msg), decision);
    }

    getAllocationStatusList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "rStatus":      "A"
        };
        this.materialAllocationService.getAllocationStatusList(params).then(result => {
            if (result.message) {
                this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.allocationStatusList = [];
                result.data.forEach(element => {
                    if (element.defaultForNewAlloc === 'T') {
                        this.allocationStatusList.push(element);
                    }
                });
            }
        });
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(row) {
        this.submitData.workOrder = row.workOrder;
    }

    clearWorkOrder() {
        this.submitData.workOrder = '';
    }

    clearInventoryItemNumber() {
        this.submitData.invItemNumber = '';
    }

    focusId(id) {
        this.$timeout(() => {
            angular.element('#' + id).focus();
        }, 0);
    }

    keypressOnWorkOrder(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.getUpperGridDataList();
        }
    }

    keypressOnInvItemNumber(keyEvent) {
        if (keyEvent.keyCode == 13 || keyEvent.keyCode == 9) {
            this.getLowerGridDataListByInvItemNumber();
        }
    }

    checkWorkOrderExist(workOrder) {
        let flag = true;
        if (workOrder != null && workOrder != '') {
            this.domain.upperGridData.forEach(element => {
                if (element.workOrder == workOrder) {
                    flag = false;
                }
            });
        }
        return flag;
    }

    getUpperGridDataList() {
        if (this.checkWorkOrderExist(this.submitData.workOrder)) {
            let params = {
                "workOrder":    this.submitData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.materialAllocationService.getUpperGridDataList(params).then(result => {
                if (result.message || this.objectIsEmpty(result.workOrder)) {
                    let warningMessage = this.vari[0].PLEASE_ENTER_A_VALID_WORK_ORDER_NUMBER;
                    this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(res => {
                        this.focusId('workOrderMetarialAllocation');
                    });
                } else {
                    this.domain.upperGridData.push(result.workOrder);
                    this.clearWorkOrder();
                    this.focusId('workOrderMetarialAllocation');
                }
            });
        }
    }

    getLowerGridDataList() {
        let params = {
            "workOrder":    this.domain.currentUpperSelectedRecord.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.materialAllocationService.getLowerGridDataList(params).then(result => {
            if (result.message) {
                this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.lowerGridData = result.materialAllocationList;
            }
        });
    }

    getLowerGridDataListByInvItemNumber() {
        if (this.submitData.invItemNumber != null && this.submitData.invItemNumber != '') {
            let params = {
                "workOrder":           this.domain.currentUpperSelectedRecord.workOrder,
                "inventoryItemNumber": this.submitData.invItemNumber,
                "businessUnit":        this.userData.businessUnit
            };
            this.materialAllocationService.getLowerGridDataListByInvItemNumber(params).then(result => {
                if (result.message || this.objectIsEmpty(result.materialAllocation)) {
                    let msg = result.message;
                    if (msg == 'PLEASE_ENTER_OUT_STATUS_INVENTORY') {
                        let warningMessage = this.vari[0].PLEASE_ENTER_OUT_STATUS_INVENTORY;
                        warningMessage = warningMessage.replace('%1%', this.submitData.invItemNumber);
                        this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        let warningMessage = this.vari[0].msg ? this.vari[0].msg : msg;
                        this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    }
                } else {
                    this.dataService.getCurrentDBTime().then(data => {
                        if (data.data.message) {
                            this.showWarningMessage(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (new Date(data.data.currentDate) > new Date(result.materialAllocation.shelfLifeExpirationDate)) {
                                let warningMessage = this.vari[0].THE_INVENTORY_ITEM_NUMBER_SHELF_LIFE_EXPIRATION_DATE_HAS_EXPIRED_OR_IS_NEAR_EXPIRATION;
                                this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
                                    if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                        result.materialAllocation.isNew = true;
                                        result.materialAllocation.key = this.domain.allocCount++;
                                        this.domain.lowerGridData.push(result.materialAllocation);
                                    }
                                });
                            } else {
                                result.materialAllocation.isNew = true;
                                result.materialAllocation.key = this.domain.allocCount++;
                                this.domain.lowerGridData.push(result.materialAllocation);
                            }
                        }
                    });
                }
                this.clearInventoryItemNumber();
                this.focusId('invItemNumberMaterialAllocation');
            });
        }
    }

    deleteInventoryList(flag) {
        if (flag === 'byItemNumber' && this.domain.currentLowerSelectedRecord.isNew === true) {
            this.updateLowerGrid();
        } else {
            let params = {
                "businessUnit": this.userData.businessUnit
            };

            if (flag === 'byWorkOrder') {
                params = {
                    ...params,
                    "workOrder": this.domain.currentUpperSelectedRecord.workOrder,
                };
            } else if (flag === 'byItemNumber') {
                params = {
                    ...params,
                    "imMaterialAllocationPk": this.domain.currentLowerSelectedRecord.imMaterialAllocationPk
                };
            }

            this.materialAllocationService.deleteInventoryList(params).then(result => {
                if (result.message) {
                    this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (flag === 'byItemNumber') {
                        this.updateLowerGrid();
                    } else if (flag === 'byWorkOrder') {
                        this.updateUpperGrid();
                    }
                }
            });
        }
    }

    updateUpperGrid() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        this.domain.upperGridData.splice(currentRecordIndex, 1);
        if (this.domain.upperGridData.length > 0) {
            if (currentRecordIndex == 0) {
                this.domain.currentUpperSelectedRecord = this.domain.upperGridData[currentRecordIndex];
            } else {
                currentRecordIndex--;
                this.domain.currentUpperSelectedRecord = this.domain.upperGridData[currentRecordIndex];
            }
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        } else {
            this.domain.currentUpperSelectedRecord = null;
        }
    }

    updateLowerGrid() {
        let currentRecordIndex = this.domain.lowerGridData.indexOf(this.domain.currentLowerSelectedRecord);
        this.domain.lowerGridData.splice(currentRecordIndex, 1);
        if (this.domain.lowerGridData.length > 0) {
            if (currentRecordIndex == 0) {
                this.domain.currentLowerSelectedRecord = this.domain.lowerGridData[currentRecordIndex];
            } else {
                currentRecordIndex--;
                this.domain.currentLowerSelectedRecord = this.domain.lowerGridData[currentRecordIndex];
            }
            this.setLowerRecord(this.domain.lowerGridData[currentRecordIndex]);
        } else {
            this.domain.currentLowerSelectedRecord = null;
        }
    }

    saveData() {
        if (this.checkAllocationStatus()) {
            let list = this.domain.lowerGridData;
            let newAllocList = [];
            list.forEach(element => {
                if (element.isNew === true) {
                    element.allocationStatus = this.submitData.allocationStatus;
                    element.businessUnit = this.userData.businessUnit;
                    newAllocList.push(element);
                }
            });

            let params = {
                "materialAllocationList": newAllocList,
                "businessUnit":           this.userData.businessUnit
            };

            this.materialAllocationService.saveData(params).then(result => {
                if (result.message) {
                    this.showWarningMessage(result.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.init();
                    this.focusId('workOrderMetarialAllocation');
                }
            });
        } else {
            let warningMessage = this.vari[0].SELECT_ALLOCATION_STATUS;
            this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    checkAllocationStatus() {
        return !this.objectIsEmpty(this.submitData.allocationStatus);
    }

    prevRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1 && currentRecordIndex > 0) {
            currentRecordIndex--;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    nextRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1 && currentRecordIndex < this.domain.upperGridData.length - 1) {
            currentRecordIndex++;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    firstRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1) {
            currentRecordIndex = 0;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    lastRecord() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        if (this.domain.upperGridData && this.domain.upperGridData.length > 1) {
            currentRecordIndex = this.domain.upperGridData.length - 1;
            this.setUpperRecord(this.domain.upperGridData[currentRecordIndex]);
        }
    }

    setUpperRecord(record) {
        this.domain.currentUpperSelectedRecord = record;
        let dataGrid = getGridInstance(this.upperGridContainer);
        dataGrid.selectRows(this.domain.currentUpperSelectedRecord);
    }

    setLowerRecord(record) {
        this.domain.currentLowerSelectedRecord = record;
        let dataGrid = getGridInstance(this.LowerGridContainer);
        dataGrid.selectRows(this.domain.currentLowerSelectedRecord);
    }

    allowNext() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        return !this.domain.metarialAllocationEdited && this.domain.upperGridData.length && currentRecordIndex != -1 && currentRecordIndex != this.domain.upperGridData.length - 1;
    }

    allowPrev() {
        let currentRecordIndex = this.domain.upperGridData.indexOf(this.domain.currentUpperSelectedRecord);
        return !this.domain.metarialAllocationEdited && this.domain.upperGridData.length && currentRecordIndex != -1 && currentRecordIndex;
    }

    openDeleteConfirmModal(flag) {
        let warningMessage = this.vari[0].DELETE_REC_YES_NO;
        this.showWarningMessage(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteInventoryList(flag);
            }
        });
    }
}
export default MaterialAllocationController;
