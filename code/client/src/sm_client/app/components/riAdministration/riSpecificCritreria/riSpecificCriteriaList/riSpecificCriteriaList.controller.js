// LINT_TAG 4598F55F84228B828ACB91CDE1E77D030B2DF2D91CA8F95918B1134EF9ADF5BE
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../riSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';

class SpecificCriteriaListController extends SpecificCriteriaController {
    constructor(riSpecificCriteriaListService, dataService, $state, rispecificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, workinstructiondomain, messageDialogBoxService) {
        super('riSpecificCriteriaList', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.rispecificcriteriadomain = rispecificcriteriadomain;
        this.workinstructiondomain = workinstructiondomain;
        this.riSpecificCriteriaListService = riSpecificCriteriaListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.riSpecificCriteriaListGridContainer = this.enums.RI_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER;
        this.riSpecificCriteriaListGenericName = this.enums.RI_SPECIFIC_CRITERIA_LIST_GENERIC_NAME;
        this.riSpecificCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riSpecificCriteriaList tip:logout");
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
            this.riSpecificCriteriaListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.riSpecificCriteriaListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        this.riSpecificCriteriaList = this.rispecificcriteriadomain.criteriaGridData ? this.rispecificcriteriadomain.criteriaGridData : [];
        if (this.rispecificcriteriadomain.newQueryExecuted) {
            this.repaintGrid = true;
            this.rispecificcriteriadomain.newQueryExecuted = false;
            this.rispecificcriteriadomain.currentRecordIndex = 0;
        }
        this.firstLoad = true;
        this.createMapSource();
    }

    createMapSource() {
        this.rispecificcriteriadomain.mapSource = new DevExpress.data.DataSource({
            "store":    this.rispecificcriteriadomain.criteriaGridData.slice(),
            "paginate": false
        });
        this.rispecificcriteriadomain.currentGridResults = this.rispecificcriteriadomain.mapSource.store()._array.slice();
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

            if (self.rispecificcriteriadomain.criteriaGridData && self.rispecificcriteriadomain.criteriaGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.rispecificcriteriadomain.gridSettings, {})) {
                        self.rispecificcriteriadomain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.rispecificcriteriadomain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.rispecificcriteriadomain.selectedListRow == null) {
                        self.rispecificcriteriadomain.selectedListRow = self.rispecificcriteriadomain.currentGridResults[0];
                    }
                    self.rispecificcriteriadomain.currentCritRecordIndex = self.rispecificcriteriadomain.currentGridResults.indexOf(self.rispecificcriteriadomain.selectedListRow);
                    if (self.rispecificcriteriadomain.currentCritRecordIndex > -1) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.rispecificcriteriadomain.mapSource.filter(self.filter ? self.filter : null);
                    self.rispecificcriteriadomain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.rispecificcriteriadomain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.rispecificcriteriadomain.currentGridResults = items;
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
            self.rispecificcriteriadomain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.rispecificcriteriadomain.selectedListRow = e.selectedRowsData[0];
                self.rispecificcriteriadomain.currentCritRecordIndex = self.rispecificcriteriadomain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.rispecificcriteriadomain.currentCritRecordIndex = this.rispecificcriteriadomain.currentGridResults.indexOf( e.data );
                    this.rispecificcriteriadomain.selectedListRow = this.rispecificcriteriadomain.currentGridResults[this.rispecificcriteriadomain.currentCritRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riSpecificCriteriaListGridContainer, self.riSpecificCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riSpecificCriteriaListGridContainer, self.riSpecificCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.riSpecificCriteriaListGridContainer );
        dataGrid.selectRows(this.rispecificcriteriadomain.selectedListRow, false).then(() => {
            this.timeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.rispecificcriteriadomain.currentCritRecordIndex);
            }, 100);
        });
        this.updateHeaderInfo(this.rispecificcriteriadomain.selectedListRow);
        // this.rispecificcriteriadomain.requiredToolsListNeedsLoading = true;
    }

    clearGridSelection() {
        this.rispecificcriteriadomain.currentCritRecordIndex = -1;
        this.rispecificcriteriadomain.selectedListRow = null;
        let dataGrid = getGridInstance(this.riSpecificCriteriaListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.rispecificcriteriadomain.currentCritRecordIndex = this.rispecificcriteriadomain.currentGridResults.indexOf(this.rispecificcriteriadomain.selectedListRow);
        if (this.rispecificcriteriadomain.currentCritRecordIndex == -1) {
            if (this.rispecificcriteriadomain.currentGridResults.length > 0) {
                this.rispecificcriteriadomain.currentCritRecordIndex = 0;
                this.rispecificcriteriadomain.selectedListRow = this.rispecificcriteriadomain.currentGridResults[0];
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
                    this.rispecificcriteriadomain.clear();
                    this.rispecificcriteriadomain.criteriaGridData = data.data.ipCriteriaList;
                    this.rispecificcriteriadomain.newQueryExecuted = true;
                    this.rispecificcriteriadomain.modifiedCritRecord = null;
                    deferred.resolve();
                    // this.rispecificcriteriadomain.clear();
                    // this.$state.go( 'app.rispecificcriteria.rispecificcriterialist' );
                }
            });
        }
        return deferred.promise;
    }
}

export default SpecificCriteriaListController;
