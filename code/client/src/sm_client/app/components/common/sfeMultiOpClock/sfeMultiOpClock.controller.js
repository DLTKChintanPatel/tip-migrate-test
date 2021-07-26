// LINT_TAG 7A86F4053AF57D4B90F2E8BD2E0D54112C587B5952AF3DB7488A654EFB04B6A8
'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';

var parentScope = {};
var scthis;

class SfeMultiOpClockController extends ComponentController {
    constructor($state, $q, $scope, dataService, $timeout, messageDialogBoxService) {
        super('SfeMultiOpClockController', dataService, $state, $q, $scope);

        scthis = this;

        this.$q = $q;
        this.dataService = dataService;
        this.timeout = $timeout;
        this.sfeDomain = null;
        this.messageDialogBoxService = messageDialogBoxService;

        this.multipleOperationClockOnWarningGridConfig = null;
        this.multipleOperationClockOnWarningGridData = [];

        this.multipleOperationClockOnWarningGridContainer = this.enums.MULTIPLE_OPERATION_CLOCK_ON_WARNING_GRID_CONTAINER;
        this.multipleOperationClockOnWarningGridGenericName = this.enums.MULTIPLE_OPPERATION_CLOCK_ON_WARNING_GRID_GENERIC_NAME;

        $log.info("SfeMultiOpClockController: ", scthis);
    }

    openMultipleOperationClockWarningModal(gridData) {
        this.multipleOperationClockOnWarningGridData = gridData ? gridData : this.multipleOperationClockOnWarningGridData;
        this.clockedOperationsFromDifferentdWo = [];
        if (this.sfeDomain) {
            this.clockedOperationsFromDifferentdWo = this.multipleOperationClockOnWarningGridData.filter(record => record.workOrder != this.sfeDomain.currentOperationInfo.woOperationStepRecord.workOrder);
        }
        this.clockPksFromDifferentWo = this.clockedOperationsFromDifferentdWo.map(record => record.sfeClockPk);
        this.mutiOpClockWarningSelectedRows = angular.copy(this.multipleOperationClockOnWarningGridData);
        this.multipleOperationClockOnWarningGridConfig = this.getMultipeOperationClockOnWarningGridConfig(this);
        angular.element('#multipleOperationClockOnWarning').modal('show');
        this.timeout(() => {
            this.selectMultipleOpClockOnWarningGridRows(true);
        }, 500);
    }

    getMultipeOperationClockOnWarningGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.getMultipleOperationClockOnWarningGridColumns();
        gridConfig['height'] = 300;
        gridConfig['bindingOptions'] = {
            "dataSource": 'vm.results',
        };

        gridConfig['selection'] = {
            "mode": 'multiple'
        };

        gridConfig['onSelectionChanged'] = (e) => {
            if (e.currentDeselectedRowKeys && e.currentDeselectedRowKeys.length > 0 && self.clockPksFromDifferentWo.length > 0) {
                let needReSelect = false;
                for (let i = 0; i < e.currentDeselectedRowKeys.length; i++) {
                    if (self.clockPksFromDifferentWo.includes(e.currentDeselectedRowKeys[i].sfeClockPk)) {
                        needReSelect = true;
                        break;
                    }
                }
                if (needReSelect) {
                    self.selectMultipleOpClockOnWarningGridRows();
                }
            }
            self.mutiOpClockWarningSelectedRows = e.selectedRowsData;
        };

        gridConfig['stateStoring'] = initGridStateStoring(self, self.multipleOperationClockOnWarningGridContainer, self.multipleOperationClockOnWarningGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.multipleOperationClockOnWarningGridContainer, self.multipleOperationClockOnWarningGridGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getMultipleOperationClockOnWarningGridColumns() {
        return [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   this.vari[0].WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'clockInOutTime',
                "dataType":  'datetime',
                "caption":   this.vari[0].CLOCK_IN_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   this.vari[0].STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   this.vari[0].SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   this.vari[0].STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   this.vari[0].OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   this.vari[0].OPERATION_METHOD
            }
        ];
    }

    selectMultipleOpClockOnWarningGridRows(selectAll) {
        let dataGrid = getGridInstance(this.multipleOperationClockOnWarningGridContainer);
        if (dataGrid ) {
            if (selectAll) {
                dataGrid.selectRows(this.multipleOperationClockOnWarningGridData, false);
            } else if (this.clockedOperationsFromDifferentdWo.length > 0) {
                dataGrid.selectRows(this.clockedOperationsFromDifferentdWo, true);
            }
        }
        this.programmaticMultiOpClockWarningRowSelection = true;
    }

    clockOffSelectedRecords() {
        angular.element('#multipleOperationClockOnWarning').modal('hide');
        let dataGrid = getGridInstance(this.multipleOperationClockOnWarningGridContainer);
        this.mutiOpClockWarningSelectedRows = dataGrid ? dataGrid.getSelectedRowsData() : [];
        if (this.mutiOpClockWarningSelectedRows.length > 0) {
            this.clockOffMultipleRecords(this.mutiOpClockWarningSelectedRows).then(() => {
                parentScope.multiOpClockModalClickYes();
            });
        } else {
            parentScope.multiOpClockModalClickYes();
        }
    }

    closeMultiOpClockModal() {
        angular.element('#multipleOperationClockOnWarning').modal('hide');
        parentScope.multiOpClockModalClickNo();
    }

    setSfeDomain(domain) {
        this.sfeDomain = domain;
    }

    clockOffMultipleRecords(selectedClockRecords) {
        let deferred = this.$q.defer();
        if (selectedClockRecords && selectedClockRecords.length > 0) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "sfeClockList": selectedClockRecords
            };
            this.dataService.saveMultiClockOffRecords(params).then(data => {
                let message = null;
                if (data.data.message) {
                    message = data.data.message;
                } else if (data.data.success) {
                    message = "CLOCKED_OFF_RECORDS_SUCCESS";
                }
                if (message) {
                    this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        deferred.resolve();
                    });
                } else {
                    deferred.resolve();
                }
            });
        } else {
            deferred.resolve();
        }
        return deferred.promise;
    }
}

export function openMultiOpClockWarningModal(pageScope, gridData, sfeDomain) {
    $log.info("SOFT-UM-003 modal");
    parentScope = pageScope;
    scthis.vari = pageScope.vari;
    scthis.userData = pageScope.userData;
    scthis.setSfeDomain(sfeDomain);
    scthis.openMultipleOperationClockWarningModal(gridData);
}

export default SfeMultiOpClockController;

