// LINT_TAG C5CB590777BD3C87212F080D9052D9995EA51B5F04E414A2A6039CCA5ECC9644
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class SpecificCriteriaListController extends SpecificCriteriaController {
    constructor(specificCriteriaListService, dataService, $state, specificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, workinstructiondomain, messageDialogBoxService) {
        super('specificCriteriaList', dataService, specificcriteriadomain, specificCriteriaListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.specificcriteriadomain = specificcriteriadomain;
        this.workinstructiondomain = workinstructiondomain;
        this.specificCriteriaListService = specificCriteriaListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.specificCriteriaListGridContainer = this.enums.SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.specificCriteriaListGenericName = this.enums.SPECIFIC_CRITERIA_LIST_GENERIC_NAME;
        this.specificCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("specificCriteriaList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        if ( this.vari ) {
            this.specificCriteriaListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.specificCriteriaListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('WORK_INSTRUCTIONS_CLEARED', function(event, arg) {
            self.specificcriteriadomain.criteriaGridData = [];
            self.specificcriteriadomain.selectedListRow = {};
            self.specificcriteriadomain.modifiedCritRecord = null;
            self.specificcriteriadomain.deleteDisable = true;
            self.specificcriteriadomain.createNewDisable = true;
            self.specificcriteriadomain.saveDataDisable = true;
            self.specificcriteriadomain.headerData = {};
            self.loadListData();
        });

        $scope.$on('WORK_INSTRUCTIONS_REFRESHED', function(event, arg) {
            self.specificcriteriadomain.selectedListRow = {};
            self.specificcriteriadomain.modifiedCritRecord = null;
            self.updateHeaderInfo();
        });

        if (this.$state.previousState.name.includes("workinstruction")) {
            if ($stateParams && $stateParams.accessType) {
                this.specificcriteriadomain.accessType = $stateParams.accessType;
            }
            this.setReadOnlyFlags();
            this.specificcriteriadomain.fromWorkInstruction = true;
            if (!this.$state.previousState.name.includes("workinstructionspecificcriteria")) {
                self.specificcriteriadomain.selectedListRow = {};
                self.specificcriteriadomain.modifiedCritRecord = null;
            }
            // this.domain.deleteDisable = true;
            // this.domain.createNewDisable = true;
            this.domain.saveDataDisable = true;
            this.updateHeaderInfo();
            $("#workInstructionIpSpecificCriteria").addClass("active");
            this.performQueryForWorkInsSpecCrit().then(() =>{
                this.loadListData();
            });
        } else {
            // this.domain.createNewDisable = true;
            // this.domain.deleteDisable = true;
            this.loadListData();
        }

        $scope.$on('OP_STEP_CHANGED', function(event, arg) {
            self.specificcriteriadomain.headerData = {};
            self.performQueryForWorkInsSpecCrit().then(() =>{
                self.loadListData();
            });
        });

        $scope.$on('OP_STEP_LIST_CHANGED', function(event, arg) {
            self.scope.$parent.vm.scope.$parent.vm.opStepListGridData = self.workinstructiondomain.workInstructions.opListGridData;
        });
    }

    loadListData() {
        this.specificCriteriaList = this.specificcriteriadomain.criteriaGridData ? this.specificcriteriadomain.criteriaGridData : [];
        this.pivotGridConfig = updatePivotGridConfig( this.specificCriteriaList );
        let self_ = this;
        this.mapSource = new DevExpress.data.DataSource( {
            "store":    self_.specificCriteriaList,
            "paginate": false
        } );
        if (this.specificcriteriadomain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.specificcriteriadomain.newQueryExecuted = false;
            this.specificcriteriadomain.currentRecordIndex = 0;
        }
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);

            if ( this.specificcriteriadomain.criteriaGridData && this.specificcriteriadomain.criteriaGridData.length > 0 /* && this.firstLoad */ ) {
                this.firstLoad = false;
                var dataGrid = getGridInstance( self.specificCriteriaListGridContainer );
                let filter = dataGrid.getCombinedFilter();
                $log.info( 'filter', filter );
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                var lastSelectedRow = self.specificcriteriadomain.getSelectedListRow();
                var keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && lastSelectedRow == null ) {
                    e.component.selectRowsByIndexes( 0 );
                    self.critRowData = e.component.getSelectedRowsData( 0 )[0];
                    self.specificcriteriadomain.setSelectedListRow( self.critRowData );
                    this.specificcriteriadomain.currentCritRecordIndex = this.specificcriteriadomain.criteriaGridData.indexOf( self.critRowData );
                    self.updateHeaderInfo(self.critRowData);
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter( filter ? filter : null );
                self.mapSource.sort( sortOptions ? sortOptions : null );

                self.specificcriteriadomain.setCurrentGridResults( self.mapSource.store()._array );

                let self_ = this;
                if ( filter || sortOptions ) {
                    self_.mapSource.load()
                        .done( function ( items ) {
                            $log.info( 'My filtered datasource', items );
                            self_.specificcriteriadomain.setCurrentGridResults( items );
                            if ( !self_.firstLoad ) {
                                self_.specificcriteriadomain.currentRecordIndex = 0;
                                self_.setRecord( ( self.specificcriteriadomain.getCurrentGridResults()[self_.specificcriteriadomain.currentRecordIndex] ), self.parentScope );
                                self_.changeSelectedRow();
                                // self_.specificcriteriadomain.createNewDisable = true;
                            // } else {
                            //     self_.firstLoad = false;
                            }
                        } );
                // } else {
                //     self_.firstLoad = false;
                }

                // if ( Object.keys( self.domain.getNcData() ).length == 0 ) {
                //     self.loadSelectedListRow( self.domain.selectedListRow );
                // }

                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    dataGrid.repaint();
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            // self.domain.clear();
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.specificcriteriadomain.currentCritRecordIndex = this.specificcriteriadomain.currentGridResults.indexOf( e.data );
                    this.specificcriteriadomain.selectedListRow = this.specificcriteriadomain.currentGridResults[this.specificcriteriadomain.currentCritRecordIndex];
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.onRowRemoving = ( e ) => {
            $log.info( 'onRowRemoving', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            $log.info( 'onInitNewRow', e );
        };
        gridConfig.stateStoring = initGridStateStoring( self, self.specificCriteriaListGridContainer, self.specificCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.specificCriteriaListGridContainer, self.specificCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
            //Add pivot grid button
            activatePivotGrid( e, self.vari[0], self.pivotGridConfig, self.ncListGridData );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.specificCriteriaListGridContainer );
        dataGrid.selectRows( this.specificcriteriadomain.selectedListRow, false );
        this.scrollToSelectedListRow( dataGrid, this.specificcriteriadomain.currentCritRecordIndex );
        this.updateHeaderInfo(this.specificcriteriadomain.selectedListRow);
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    // Below Code is related to IP Spec Crit in SFE Work Instruction

    performQueryForWorkInsSpecCrit() {
        let deferred = this.$q.defer();
        if (this.workinstructiondomain.workInstructions.selectedOperationStep) {
            let currentRecord = this.workinstructiondomain.workInstructions.queryType == "routing" ? this.workinstructiondomain.workInstructions.selectedRouting  : this.workinstructiondomain.workInstructions.selectedWo;
            let selectedOperationStep = this.workinstructiondomain.workInstructions.selectedOperationStep;
            let params = {
                "operationCode": selectedOperationStep.operationCode,
                "stepOrderSub":  selectedOperationStep.stepOrderSub,
                "stepOrder":     selectedOperationStep.stepOrder,
                "businessUnit":  selectedOperationStep.businessUnit,
                "partNumber":    currentRecord ? currentRecord.partNumber : "",
                // partRevision: currentRecord ? currentRecord.partRevision : ""
            };
            this.dataService.getSpecificCriteriaList(params).then(data =>{
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#specCriteriaListWarningModal").modal("show");
                    deferred.reject();
                } else {
                    this.specificcriteriadomain.clear();
                    this.specificcriteriadomain.criteriaGridData = data.data.ipCriteriaList;
                    this.specificcriteriadomain.newQueryExecuted = true;
                    this.specificcriteriadomain.modifiedCritRecord = null;
                    deferred.resolve();
                    // this.specificcriteriadomain.clear();
                    // this.$state.go( 'app.specificcriteria.specificcriterialist' );
                }
            });
        }
        return deferred.promise;
    }

    // navigateToDetailPage(){
    //     if(this.$state.current.name.includes("app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria")){
    //         this.$state.go( 'app.shopfloorexecution.sfeworkinstruction.sfeworkinstructionspecificcriteria.sfeworkinstructionspeccritdetail' );
    //     }
    //     else if(this.$state.current.name == "app.specificcriteria.specificcriterialist"){
    //         this.$state.go( 'app.specificcriteria.specificcriteriadetail' );
    //     }
    // }

    navigateToDetailPage() {
        if (this.$state.current.name == "app.specificcriteria.specificcriterialist") {
            this.$state.go( 'app.specificcriteria.specificcriteriadetail' );
        } else {
            if (this.$state.current.name.includes("app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria")) {
                this.$state.go('app.workinstruction.workinstructionsteprelation.workinstructionstepspecificcriteria.workinstructionstepspeccritdetail');
            } else if (this.$state.current.name.includes("app.workinstruction.workordersteprelation.workorderstepspecificcriteria")) {
                this.$state.go('app.workinstruction.workordersteprelation.workorderstepspecificcriteria.workorderstepspeccritdetail');
            }
        }
    }
}

export default SpecificCriteriaListController;
