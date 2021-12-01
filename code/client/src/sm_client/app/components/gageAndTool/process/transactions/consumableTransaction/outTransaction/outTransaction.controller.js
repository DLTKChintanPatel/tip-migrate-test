// LINT_TAG 3C2FB653C300B54976BBE28687A649F507375D38A17B1B0CB05A1AB5CA3859FD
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
        this.domain.clearTab();
        this.firstLoad = true;
        this.createMapSource();
        if (this.isNullOrUndefined(this.domain.transactionDate)) {
            this.outTransactionService.getCurrentDBTime().then(data => {
                if (data.message) {
                    this.domain.transactionDate = new Date();
                } else {
                    this.domain.transactionDate = new Date(data.currentDate);
                    this.domain.info.dateTaken = this.domain.transactionDate;
                }
            });
        } else {
            this.domain.info.dateTaken = this.domain.transactionDate;
        }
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
            } else {
                e.component.selectRowsByIndexes(this.domain.currentRecordIndex);
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (this.domain.recordEdited) {
                e.cancel = true;
            }
        };
        gridConfig.stateStoring = initGridStateStoring(this, this.gridContainer, this.gridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.gridContainer, this.gridGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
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
            this.domain.info.location = rows[0].locateCode;
        }
    }

    openProjectFindForm() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(rows) {
        angular.element('#projectQuery').modal('hide');
        if (rows && rows.length > 0) {
            this.domain.info.project = rows[0].project;
            this.domain.info.contract = rows[0].contract;
        }
    }

    setContractFromProject() {
        if (!this.isNullOrEmptyString(this.domain.info.project)) {
            let params = {
                "project":             this.domain.info.project,
                "useProgramToProject": "F",
                "businessUnit":        this.userData.businessUnit
            };
            this.outTransactionService.getProjectList(params).then(data => {
                if (data.projectList && data.projectList.length > 0) {
                    this.domain.info.contract = data.projectList[0].contract;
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
            this.domain.info.contract = rows[0].contract;
        }
    }

    openWorkOrderFindForm() {
        openWorkOrderFindForm(this);
    }

    selectWorkOrderFind(row) {
        if (row) {
            this.domain.info.workOrder = row.workOrder;
            this.domain.info.project = row.project;
            this.domain.info.contract = row.contract;
        }
    }

    setProjectAndContractFromWorkOrder() {
        if (!this.isNullOrEmptyString(this.domain.info.workOrder)) {
            let params = {
                "workOrder":    this.domain.info.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.outTransactionService.getWorkOrder(params).then(data => {
                if (data.workOrder) {
                    this.domain.info.project = data.workOrder.project;
                    this.domain.info.contract = data.workOrder.contract;
                }
            });
        }
    }

    checkOutTransactionData(warningAccepted = [], continueDespiteFails = false, skipLoginIdValidation = false) {
        this.validateEmployee(skipLoginIdValidation).then(() => {
            let params = {
                ...this.domain.info,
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
                    this.cancelTransaction();
                }
            });
        });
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
            this.checkOutTransactionData(acceptedWarnings, true, true);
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