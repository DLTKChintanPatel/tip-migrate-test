// LINT_TAG EF2F7C24B394228F89A19004373514084D3A87ED2B444DA393933EF941265CAC
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../riCommonCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, getAllSortOptions } from '../../../grid/grid.controller';

class RiCommonCriteriaListController extends SpecificCriteriaController {
    constructor(riCommonCriteriaListService, dataService, $state, ricommoncriteriadomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('riCommonCriteriaList', dataService, ricommoncriteriadomain, riCommonCriteriaListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ricommoncriteriadomain;
        this.riCommonCriteriaListService = riCommonCriteriaListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.riCommonCriteriaListGridContainer = this.enums.RI_COMMON_CRIT_LIST_GRID_CONTAINER;
        this.riCommonCriteriaListGenericName = this.enums.RI_COMMON_CRIT_LIST_GENERIC_NAME;
        this.riCommonCriteriaList = [];
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("riCommonCriteriaList tip:logout");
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
            this.riCommonCriteriaListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.riCommonCriteriaListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('DATA_DELETED', function(event, arg) {
            self.createMapSource();
            self.changeSelectedRow();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        this.riCommonCriteriaList = this.domain.criteriaGridData ? this.domain.criteriaGridData : [];
        let self_ = this;
        if (this.domain.newQueryExecuted) {
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentRecordIndex = 0;
        }
        this.firstLoad = true;
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.criteriaGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    setScreenAccess() {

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
        gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource':            'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': false,
            'editing.allowAdding':   false,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.domain.criteriaGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedListRow == null) {
                        self.domain.selectedListRow = self.domain.currentGridResults[0];
                    }
                    self.domain.currentCritRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentCritRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedListRow = e.selectedRowsData[0];
                self.domain.currentCritRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentCritRecordIndex];
                    this.domain.originalRecord = angular.copy(this.domain.selectedListRow);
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
        gridConfig.stateStoring = initGridStateStoring( self, self.riCommonCriteriaListGridContainer, self.riCommonCriteriaListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.riCommonCriteriaListGridContainer, self.riCommonCriteriaListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.riCommonCriteriaListGridContainer );
        dataGrid.selectRows(this.domain.selectedListRow, false).then(() => {
            this.timeout(() => {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentCritRecordIndex);
            }, 100);
        });
        // this.updateHeaderInfo(this.domain.selectedListRow);
        // this.domain.requiredToolsListNeedsLoading = true;
    }

    clearGridSelection() {
        this.domain.currentCritRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = getGridInstance(this.riCommonCriteriaListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentCritRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentCritRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentCritRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    navigateToDetailPage() {
        this.$state.go( 'app.ricommoncriteria.ricommoncriteriadetail' );
    }
}

export default RiCommonCriteriaListController;
