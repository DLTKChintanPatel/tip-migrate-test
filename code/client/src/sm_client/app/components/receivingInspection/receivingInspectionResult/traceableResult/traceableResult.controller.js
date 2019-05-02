// LINT_TAG 56C84CDF96B8D99DB03B06E96ECC2F1E4F4410BF3B0E6020759CFF2AD83403A3
'use strict';
import $log from 'hlog';
import RIResultController from '../RIResult.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';
import { openRITraceabilityModal } from '../../receivingInspectionModals/RITraceability/RITraceability.controller';
import { openRiAuditTrailModal } from '../../receivingInspectionModals/RiAuditTrail/RiAuditTrail.controller';

class TraceableResultController extends RIResultController {
    constructor(traceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("traceableResultRI", traceableResultService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, receivingInspectionService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.traceableResultService = traceableResultService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.Timeout = $timeout;
        
        this.RITraceableResultGridContainer = this.enums.RI_TRACEABLE_RESULT_LIST_GRID_CONTAINER;
        this.RITraceableResultGenericName = this.enums.RI_TRACEABLE_RESULT_LIST_GENERIC_NAME;
        this.RITraceableResultGridConfig = this.getListGridConfig(this);

        this.riFaiCompleteGridContainer = this.enums.RI_FAI_COMPLETE_SERIAL_GRID_CONTAINER;
        
        this.traceGridContainer = this.enums.RI_FAI_COMP_TRACE_GRID_CONTAINER;
        this.assignGridContainer = this.enums.RI_FAI_COMP_ASSIGNED__GRID_CONTAINER;
        
        let self = this;
        this.getAttachmentSettings();
        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', () => {
            if (!this.isTraceControlled()) {
                this.$state.go('app.receivinginspection.nontraceableresult');
            }
            self.loadGridData(self);
        });

        this.loadGridData(this);
    }

    cancelChanges() {
        this.domain.currentRITraceableResultRecord = {};
        this.domain.currentRITraceableResultIndex = 0;
    }

    loadGridData(self) {
        if(!self) self = this;
        self.domain.RITraceableResultData = self.domain.modifiedRiIdentRec ? self.domain.modifiedRiIdentRec.transactList : [];
        self.domain.RITraceableResultData = self.domain.RITraceableResultData ? self.domain.RITraceableResultData : [];
        self.mapSource = new DevExpress.data.DataSource({
            store: self.domain.RITraceableResultData,
            paginate: false
        });
        // self.setQtyColumn(self, 1);
        self.Timeout(() => {
            getGridInstance(this.RITraceableResultGridContainer).refresh();
            getGridInstance(this.RITraceableResultGridContainer).repaint();
        }, 0);
    }

    clearQuantities() {
    }

    setQtyColumn(self, loop) {
        let dataGrid = getGridInstance(self.RITraceableResultGridContainer);
        if (!dataGrid && loop < 40){
            this.Timeout(() => { this.setQtyColumn(self, ++loop);}, 100);
        } else{
            $log.info("dataGrid: ", dataGrid);
            if(dataGrid){ 
                if (self.domain.currentSelectedRI && self.domain.currentSelectedRI.isSerialized == 'T') {
                    dataGrid.columnOption("qtySn", "visible", "false");
                    $log.info("qtySn visible to false");
                } else {
                    dataGrid.columnOption("qtySn", "visible", "true");
                    $log.info("qtySn visible to true");
                }
                this.Timeout(() => { dataGrid.repaint(); }, 0);
            }
        }
    }

    canSplit() {
        if (this.domain.currentRITraceableResultRecord && this.domain.currentRITraceableResultRecord.action == 'O' && this.domain.currentRITraceableResultRecord.qtySn > 0) {
            return true;
        } else {
            return false;
        }
    }

    openSplit() {
        this.splitQty = "";
        angular.element("#riTraceableSplitModal").modal('show');
    }

    doSplit() {
        // validate
        if (this.splitQty >= this.domain.currentRITraceableResultRecord.qtySn) {
            let msg = this.vari[0].TRACEABLE_SPLIT_ERR;
            msg = msg.replace("%1%", this.domain.currentRITraceableResultRecord.qtySn);
            this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            return;
        }

        angular.element("#riTraceableSplitModal").modal('hide');
        if (this.splitQty == 0) {
            return;
        }
        let params = {};
        params.risn = this.domain.currentSelectedRI.risn;
        params.businessUnit = this.userData.businessUnit;
        params.sourceTransact = this.domain.currentRITraceableResultRecord;
        params.splitAmount = this.splitQty;
        this.traceableResultService.splitRiTransact(params).then(data => {
            $log.info("splitRiTransact result: ", data);
            if (data.message) {
                let msg = this.getVariMessage(data.message);
                msg = msg.replace("%1%", this.domain.currentRITraceableResultRecord.qtySn);
                this.messageDialogBoxService.show(msg, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.RITraceableResultData = data.transactList;
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        dataGrid.selectRows(this.domain.currentRITraceableResultRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.traceableResultService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.repaintChangesOnly = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 300;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.RITraceableResultGridContainer);
            
            if (this.domain.RITraceableResultData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentRITraceableResultRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionTraceableResultRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionTraceableResultRowData) {
                        this.domain.currentRITraceableResultRecord = self.receivingInspectionTraceableResultRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRITraceableResultResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRITraceableResultResults = items;
                            if (!self.domain.firstRITraceableResultLoad) {
                                self.domain.currentRITraceableResultIndex = 0;
                                self.setRecord(self.domain.currentRITraceableResultResults[self.domain.currentRITraceableResultIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRITraceableResultLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.RITraceableResultGridContainer, self.RITraceableResultGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.RITraceableResultGridContainer, self.RITraceableResultGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            this.domain.currentRITraceableResultRecord = e.data
            this.domain.currentRITraceableResultIndex = this.domain.RITraceableResultData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }

    firstTraceRecord() {
        this.domain.currentRITraceableResultIndex = 0;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    prevTraceRecord() {
        this.domain.currentRITraceableResultIndex--;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    nextTraceRecord() {
        this.domain.currentRITraceableResultIndex++;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }
    lastTraceRecord() {
        this.domain.currentRITraceableResultIndex = this.domain.currentRITraceableResultResults.length - 1;
        this.domain.currentRITraceableResultRecord = this.domain.currentRITraceableResultResults[this.domain.currentRITraceableResultIndex];
        this.changeSelectedRow();
    }

    getUILayoutView() {
        return [this.criticalView, this.quantityView];
    }

    defaultUiFields() {
        this.quantityView = [
            {
                "id": "qtyOpen",
                "elementType": "number",
                "displayLabelID": "OPEN",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyOpen",
            },
            {
                "id": "qtyAccepted",
                "elementType": "number",
                "displayLabelID": "ACCEPTED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyAccepted",
            },
            {
                "id": "qtyRejected",
                "elementType": "number",
                "displayLabelID": "RTV",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyRejected",
            },
            {
                "id": "qtyMrb",
                "elementType": "number",
                "displayLabelID": "NCR",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyMrb",
            },
            {
                "id": "qtyScrap",
                "elementType": "number",
                "displayLabelID": "SCRAPPED",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyScrap",
            },
            {
                "id": "qtyDestroyed",
                "elementType": "number",
                "displayLabelID": "DESTROYED_IN_TEST",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "qtyDestroyed",
            },
        ];
        this.criticalView = [{
                "id": "additionalChanges",
                "elementType": "input",
                "displayLabelID": "ADDITIONAL_CHANGES",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "additionalChanges",
                "ngChangeEventName": "valueChanged",
            }, {
                "id": "country",
                "elementType": "input",
                "displayLabelID": "COUNTRY_OF_ORIGIN",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "country",
                "ngChangeEventName": "valueChanged",
            }, {
                "id": "countryOfMelt",
                "elementType": "input",
                "displayLabelID": "COUNTRY_OF_MELT",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "countryOfMelt",
                "ngChangeEventName": "valueChanged",
            },
            {
                "id": "dateCompleted",
                "elementType": "input",
                "displayLabelID": "DATE_INSP_COMPLETE",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateCompleted",
                "ngChangeEventName": "valueChanged",
            },
            {
                "id": "inspBy",
                "elementType": "input",
                "displayLabelID": "INSPECTED_BY",
                "isVisible": true,
                "isReadOnly": true,
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "inspBy",
                "isDrilldown": true,
                "drilldownClickEventName": "drilldownInspectedBy",
                "ngChangeEventName": "valueChanged",
            }, {
                "id": "dateInsp",
                "elementType": "date",
                "displayLabelID": "DATE_INSP_STARTED",
                "isVisible": true,
                "isReadOnly": this.fieldReadOnly || this.domain.riSetup.alwDtEntOnLot != 'T',
                "dataSourceName": "domain.modifiedRiIdentRec.riRecord",
                "bindValue": "dateInsp",
                "ngChangeEventName": "valueChanged",
            },
        ];
    }

    openTraceable() {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let qty = selectedRows[0].qtySn;
        this.decrementQtyBasedOnAction(selectedRows[0].action, qty);
        this.Timeout(() => {
            selectedRows[0].action = 'O';
            dataGrid.selectRows(selectedRows[0], false);
        },0);
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen += qty;
        this.domain.setFlagChange(true);
        dataGrid.repaint();
    }

    actionOnTraceable(action, varName) {
        let dataGrid = getGridInstance(this.RITraceableResultGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        let qty = selectedRows[0].qtySn;
        this.Timeout(() => {
            selectedRows[0].action = action;
            dataGrid.selectRows(selectedRows[0], false);
        },0);
        this.domain.modifiedRiIdentRec.riRecord[varName] += qty;
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen -= qty;
        dataGrid.repaint();
        this.domain.setFlagChange(true);
    }

    getMrbSerials () {
        let serials = [];
        for(let serial of this.domain.RITraceableResultData) {
            if(serial.action == 'N' && !serial.riNcsn) {
                serials.push(serial);
            }
        }
        return serials;
    }

    decrementQtyBasedOnAction(action, qty) {
        switch(action) {
            case 'A':
                this.domain.modifiedRiIdentRec.riRecord.qtyAccepted -= qty;
                break;
            case 'R':
                this.domain.modifiedRiIdentRec.riRecord.qtyRejected -= qty;
                break;
            case 'N':
                this.domain.modifiedRiIdentRec.riRecord.qtyMrb -= qty;
                break;
            case 'S':
                this.domain.modifiedRiIdentRec.riRecord.qtyScrap -= qty;
                break;
            case 'D':
                this.domain.modifiedRiIdentRec.riRecord.qtyDestroyed -= qty;
                break;
            default:
                break;
        }
    }

    // FAI

    initializeFaiCompleteGrid() {
        this.riFaiCompleteGridConfig = this.getFAICompleteGridConfig();
    }

    getFAICompleteGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.traceableResultService.getFaiCompleteGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    // Assign traceability

    openAssignTraceability() {
        angular.element("#assignTraceability").modal('show');
        this.traceGridData = [];
        this.assignGridData = angular.copy(this.riFaTrans);
        this.domain.modifiedRiIdentRec.transactList.forEach((trace, i) => {
            trace.serialNum = trace.beginningSn;
            let flag = true;
            this.assignGridData.forEach(assign => {
                if(trace.serialNum == assign.serialNum) {
                    flag = false;
                }
            });
            if(flag) {
                this.traceGridData.push(angular.copy(trace));
            }
        });
        this.traceGridConfig = this.getTraceGridConfig();
        this.assignGridConfig = this.getAssignedGridConfig();
    }

    getTraceGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.traceableResultService.getTraceAssignedGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    getAssignedGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.traceableResultService.getTraceAssignedGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.paging = {
            "pageSize": 10
        };
        gridConfig.export = {
            "enabled": false
        };
        return gridConfig;
    }

    moveTraceToAssign() {
        let traceDataGrid = getGridInstance(this.traceGridContainer);
        let traceData = traceDataGrid.getSelectedRowsData()[0];
        if(!traceData) return;
        let index = this.traceGridData.indexOf(traceData);
        if(index != -1) {
            this.traceGridData.splice(index,1);
            this.assignGridData.push(traceData);
        }
    }
    
    moveAssignToTrace() {
        let assignedDataGrid = getGridInstance(this.assignGridContainer);
        let assignedData = assignedDataGrid.getSelectedRowsData()[0];
        if (!assignedData) return;
        let index = this.assignGridData.indexOf(assignedData);
        if(index != -1) {
            this.assignGridData.splice(index, 1);
            this.traceGridData.push(assignedData);
        }
    }

    saveAssignedTraceability() {
        this.riFaTrans = angular.copy(this.assignGridData);
    }

    acceptAllOpenComplete() {
        this.domain.modifiedRiIdentRec.riRecord.qtyAccepted += this.domain.modifiedRiIdentRec.riRecord.qtyOpen;
        this.domain.modifiedRiIdentRec.riRecord.qtyOpen = 0;
        this.domain.modifiedRiIdentRec.transactList.forEach(row => {
            if(row.action == 'O') {
                row.action = 'A';
            }
        });
        this.inspectionComplete();
    }

    openRITraceabilityModal() {
        openRITraceabilityModal();
    }

    updateTransactList(data) {
        this.transactList = angular.copy(data);
        this.saveRITransactList(false).then(res => {
            this.domain.modifiedRiIdentRec.transactList = res.transactList;
            this.domain.modifiedRiIdentRec.riRecord.isLotControlled = (data.length) ? 'T' : 'F';
            angular.element('#riTraceabilityModal').modal('hide');
            this.valueChanged();
            this.loadGridData();
        }).catch(err => {
            if (err == this.enums.MESSAGE_DIALOG_BOX.NO) {
                angular.element('#riTraceabilityModal').modal('hide');
            } else if (err == this.enums.MESSAGE_DIALOG_BOX.OK) {
                angular.element('#riTraceabilityModal').modal('hide');
            }
        });
    }

    viewAuditTrail() {
        if(this.domain.modifiedRiIdentRec.riRecord) {
            let params = {
                risn: this.domain.modifiedRiIdentRec.riRecord.risn,
                receiverNum: this.domain.modifiedRiIdentRec.riRecord.receiverNum,
                businessUnit: this.domain.modifiedRiIdentRec.riRecord.businessUnit
            };
            openRiAuditTrailModal(params);
        }
    }
}

export default TraceableResultController;
