// LINT_TAG 62957D1997D4C6D6C1F9249A4ADDEF1B6108D85D2228C0CD0637D7A3D6D69236
'use strict';
import $log from 'hlog';
import SpecificInstructionController from '../specificInstruction.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class SpecificInstructionListController extends SpecificInstructionController {
    constructor(specificInstructionListService, dataService, $state, specificInstructionDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('specificinstructionlist', dataService, specificInstructionDomain, specificInstructionListService, $state, $stateParams, $q, $scope);
        super.activate();
        this.specificInstructionListService = specificInstructionListService;
        this.dataService = dataService;
        this.domain = specificInstructionDomain;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.specificInstructionListGridContainer = this.enums.SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER;
        this.specificInstructionListGridCanEdit = false;
        this.specificInstructionListGenericName = this.enums.SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME;
        this.loadData();
        this.domain.isCreatingNewSpecificInstruction = false;
        let self1 = this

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

        $scope.$on('SPECIFIC_INSTRUCTION_RECORD_CHANGED', function(event,arg){
            self1.changeSelectedRow();
         });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.specificInstructionGridData.slice(),
            paginate: false
        })
    }

    loadData() {
        if(this.domain.specificInstructionGridData) {
            this.specificInstructionGridData = this.domain.specificInstructionGridData;
        } else {
            this.specificInstructionGridData = [];
        }
        this.specificInstrucionListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.specificInstructionListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e); 
            let dataGrid = getGridInstance(self.specificInstructionListGridContainer);

            if(this.domain.specificInstructionGridData.length > 0){
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedSpecificInstructionRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow,{})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.specificInstructionRowData = e.component.getSelectedRowsData(0)[0];
                    if(self.specificInstructionRowData){
                        this.domain.currentSelectedSpecificInstructionRecord = self.specificInstructionRowData
                    }
                } else if ( lastSelectedRow ){
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter: null);
                self.mapSource.sort(sortOptions ? sortOptions:null);

                self.domain.currentSpecificInstructionGridResults = self.mapSource.store()._array;

                if (filter || sortOptions){
                    self.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self.domain.currentSpecificInstructionGridResults = items;
                        if(!self.domain.firstLoad){
                            self.domain.currentRecordIndex = 0;
                            self.setRecord(( self.domain.currentSpecificInstructionGridResults[self.domain.currentRecordIndex]));
                            self.changeSelectedRow();
                        }
                        else{
                            self.domain.firstLoad = false;
                        }
                    });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            if(this.domain.currentSelectedSpecificInstructionRecord.planNumber != null){
                this.domain.createNewDisable = true;
                this.domain.deleteDisable = true;
                this.domain.isCopyHeaderDisable = true;
                this.domain.auditTrailDisable = true;
                this.specificInstructionListGridCanEdit = false;
            } else {
                this.domain.createNewDisable = false;
                this.domain.deleteDisable = false;
                this.domain.isCopyHeaderDisable = false;
                this.domain.auditTrailDisable = false;
                this.specificInstructionListGridCanEdit = true;
            }

        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                if (!this.isInMfgPlanSpecificInstruction()) {
                    this.state.go('app.codemaintenance.specificinstruction.specificinstructiondetails');
                } else {
                    this.state.go('app.masterdata.mdmanufacturingplan.mdmanufacturingplanspecificinstructions.mfgspecificinstructiondetails');
                }
            } else {
                this.domain.currentSelectedSpecificInstructionRecord = e.data
                this.domain.currentRecordIndex = this.domain.currentSpecificInstructionGridResults.indexOf(e.data);
            }
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.specificInstructionListGridContainer, self.specificInstructionListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.specificInstructionListGridContainer, self.specificInstructionListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        }

        return gridConfig;
    }

    changeSelectedRow(){
        let dataGrid = getGridInstance(this.specificInstructionListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSpecificInstructionRecord, false);
    }
}

export default SpecificInstructionListController;