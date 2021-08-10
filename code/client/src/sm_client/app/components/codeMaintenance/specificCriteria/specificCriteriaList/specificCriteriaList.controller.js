// LINT_TAG 12F770B96419BCF27F2733932AF6438CC68FDFD844E2C4912E7010A3BBB64A57
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../specificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';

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
        //this.pivotGridConfig = updatePivotGridConfig( this.specificCriteriaList );
        if (this.specificcriteriadomain.newQueryExecuted) {
            this.firstLoad = true;
            this.repaintGrid = true;
            this.specificcriteriadomain.newQueryExecuted = false;
            this.specificcriteriadomain.currentRecordIndex = 0;
        }
        this.createMapSource();
    }

    createMapSource() {
        this.specificcriteriadomain.mapSource = new DevExpress.data.DataSource( {
            "store":    this.specificcriteriadomain.criteriaGridData.slice(),
            "paginate": false
        } );
        this.specificcriteriadomain.currentGridResults = this.specificcriteriadomain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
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
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);

            if (self.specificcriteriadomain.criteriaGridData && self.specificcriteriadomain.criteriaGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.specificcriteriadomain.gridSettings, {})) {
                        self.specificcriteriadomain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.specificcriteriadomain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.specificcriteriadomain.selectedListRow == null) {
                        self.specificcriteriadomain.selectedListRow = self.specificcriteriadomain.currentGridResults[0];
                    }
                    self.specificcriteriadomain.currentCritRecordIndex = self.specificcriteriadomain.currentGridResults.indexOf(self.specificcriteriadomain.selectedListRow);
                    if (self.specificcriteriadomain.currentCritRecordIndex > -1) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.specificcriteriadomain.mapSource.filter(self.filter ? self.filter : null);
                    self.specificcriteriadomain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.specificcriteriadomain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.specificcriteriadomain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
                if ( self.repaintGrid ) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    let dataGrid = getGridInstance(self.riSpecificCriteriaListGridContainer);
                    if (dataGrid) {
                        dataGrid.repaint();
                    }
                }
            }
            self.specificcriteriadomain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.specificcriteriadomain.selectedListRow = e.selectedRowsData[0];
                self.specificcriteriadomain.currentCritRecordIndex = self.specificcriteriadomain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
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
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.specificCriteriaListGridContainer );
        dataGrid.selectRows(this.specificcriteriadomain.selectedListRow, false).then(() => {
            this.timeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.specificcriteriadomain.currentCritRecordIndex);
            }, 100);
        });
        this.updateHeaderInfo(this.specificcriteriadomain.selectedListRow);
    }

    clearGridSelection() {
        this.specificcriteriadomain.currentCritRecordIndex = -1;
        this.specificcriteriadomain.selectedListRow = null;
        let dataGrid = getGridInstance(this.specificCriteriaListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.specificcriteriadomain.currentCritRecordIndex = this.specificcriteriadomain.currentGridResults.indexOf(this.specificcriteriadomain.selectedListRow);
        if (this.specificcriteriadomain.currentCritRecordIndex == -1) {
            if (this.specificcriteriadomain.currentGridResults.length > 0) {
                this.specificcriteriadomain.currentCritRecordIndex = 0;
                this.specificcriteriadomain.selectedListRow = this.specificcriteriadomain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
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
