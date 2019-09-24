// LINT_TAG C1862A1B103BDEA2059CCB24EEC6FB69D9F3702C57892D8E25022E005EAB1564
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';
import lodash from 'lodash';
class SpecificInstructionListController extends SpecificInstructionController {
    constructor(specificInstructionListService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout, mdManufacturingPlanDomain, messageDialogBoxService) {
        super('specificinstructionlist', dataService, specificInstructionDomain, specificInstructionListService, $state, $stateParams, $q, $scope, mdManufacturingPlanDomain, messageDialogBoxService);
        super.activate();
        this.specificInstructionListService = specificInstructionListService;
        this.dataService = dataService;
        this.domain = specificInstructionDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;// !this.canCreateSpecificInstruction();
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.specificInstructionListGridContainer = this.enums.SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER;
        this.specificInstructionListGridCanEdit = false;
        this.specificInstructionListGenericName = this.enums.SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME;
        this.domain.isCreatingNewSpecificInstruction = false;
        let self1 = this;

        $scope.$on( 'tip:logout', () => {
            $log.info( "specificInstructionList tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );

        if (this.isInMfgPlanSpecificInstruction()) {
            if (!this.$state.previousState.name.includes("app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions")) {
                this.domain.clearDomain();
            }
        } else if (!this.$state.previousState.name.includes("app.codemaintenance.specificinstruction")) {
            this.domain.clearDomain();
        }

        this.loadData();

        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_CHANGED', function(event, arg) {
            self1.changeSelectedRow();
        });

        $scope.$on('CREATE_SPECIFIC_INSTRUCTION', () => {
            this.domain.createNewRecord = true;
            $state.go(self1.urlNavigateToDetails);
        });

        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_UPDATED', function(event, arg) {
            self1.loadData();
        });
        $scope.$on('MANUFACTURING_PLAN_RECORD_CHANGED', function(event, arg) {
            self1.domain.clearDomain();
            self1.loadData();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.specificInstructionGridData.slice(),
            "paginate": false
        });
    }

    canCreateSpecificInstruction() {
        return !(
            !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType ||
            this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V" ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW')
        );
    }

    canEditSpecificInstruction() {
        return !(
            !this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType ||
            this.userData.menuAccessMap.SNfrmSnSpecInstruct218.accessType == "V" ||
            lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (!this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null) != null) ||
            (this.isFromMfgPlan && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planNumber', null)
                != lodash.get(this.domain, 'currentSelectedSpecificInstructionRecord.planNumber', null))
        );
    }

    loadData() {
        if (this.isInMfgPlanSpecificInstruction()) {
            if (this.domain.specificInstructionGridData && this.domain.specificInstructionGridData.length < 1) {
                this.getSpecificInstructionForPlan();
            } else {
                this.specificInstructionGridData = this.domain.specificInstructionGridData;
            }
        } else if (this.domain.specificInstructionGridData) {
            this.specificInstructionGridData = this.domain.specificInstructionGridData;
        } else {
            this.specificInstructionGridData = [];
        }
        this.specificInstrucionListGridConfig = this.listGetGridConfig(this);
    }

    getSpecificInstructionForPlan() {
        if (this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit == null) {
            return;
        }
        let params = {
            "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
            "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
            "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
            "rStatus":      "A"
        };
        this.specificInstructionListService.getSpecificInstructiosForPlan(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.specificInstructionList) {
                    this.domain.specificInstructionGridData = data.specificInstructionList;
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.specificInstructionGridData.slice(),
                    "paginate": false
                });
                this.specificInstructionGridData = this.domain.specificInstructionGridData;
                this.domain.firstLoad = true;
                this.domain.currentSelectedSpecificInstructionRecord = {};
            }
        });
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.specificInstructionListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.specificInstructionListGridContainer);

            if (this.domain.specificInstructionGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedSpecificInstructionRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.specificInstructionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.specificInstructionRowData) {
                        this.domain.currentSelectedSpecificInstructionRecord = self.specificInstructionRowData;
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSpecificInstructionGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSpecificInstructionGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(( self.domain.currentSpecificInstructionGridResults[self.domain.currentRecordIndex]));
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            if (self.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep) {
                self.domain.currentRecordIndex = self.domain.currentSpecificInstructionGridResults.findIndex(row => {
                    return row.operationCode === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.operationCode
                        && row.stepOrder === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.stepOrder
                        && row.stepOrderSub === this.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep.stepOrderSub;
                });
                if (self.domain.currentRecordIndex != -1) {
                    self.setRecord(( self.domain.currentSpecificInstructionGridResults[self.domain.currentRecordIndex]));
                    self.changeSelectedRow();
                } else {
                    self.domain.operationStepFromRouting = self.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep;
                    self.deselectAllRows();
                }
                self.setRecord({});
                self.mdManufacturingPlanDomain.currentSelectedRoutingOperationStep = null;
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            // if (this.domain.currentSelectedSpecificInstructionRecord.planNumber != null) {
            //     this.domain.createNewDisable = true;
            //     this.domain.deleteDisable = true;
            //     this.domain.isCopyHeaderDisable = true;
            //     this.domain.auditTrailDisable = true;
            //     this.specificInstructionListGridCanEdit = false;
            // } else {
            const data = e.selectedRowsData[0];
            this.domain.currentSelectedSpecificInstructionRecord = data;
            this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.indexOf(data);
            this.domain.createNewDisable = !this.canCreateSpecificInstruction();
            this.domain.deleteDisable = true; // no functionality was implemented in this screen to delete a row
            this.domain.isCopyHeaderDisable = true; // no functionality was implemented in this screen to copy a row
            this.domain.auditTrailDisable = true; // no functionality was implemented in this screen to show audit for a row
            this.specificInstructionListGridCanEdit = !this.canEditSpecificInstruction();
            // }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                if (!this.isInMfgPlanSpecificInstruction()) {
                    this.state.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                } else {
                    this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                }
            } else {
                this.domain.currentSelectedSpecificInstructionRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.indexOf(e.data);
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.specificInstructionListGridContainer, self.specificInstructionListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.specificInstructionListGridContainer, self.specificInstructionListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.specificInstructionListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
    }

    deselectAllRows() {
        let dataGrid = getGridInstance(this.specificInstructionListGridContainer);
        var keys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(keys);
    }
}

export default SpecificInstructionListController;
