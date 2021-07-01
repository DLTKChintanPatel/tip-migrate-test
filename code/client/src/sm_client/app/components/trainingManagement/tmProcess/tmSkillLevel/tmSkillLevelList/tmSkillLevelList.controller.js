// LINT_TAG F535940AF33023FE63EAA6AD0DC54578E5AA11863DB9281DE8A61CD0B2EC9C1A
'use strict';
import $log from 'hlog';
import TmSkillLevelController from '../tmSkillLevel.controller';
import GridController from '../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, gridGetSelectedRowsDataAll, getAllSortOptions } from '../../../../grid/grid.controller';

class TmSkillLevelListController extends TmSkillLevelController {
    constructor(tmSkillLevelListService, dataService, $state, tmskillleveldomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('tmSkillLevelList', dataService, tmskillleveldomain, tmSkillLevelListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);

        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = tmskillleveldomain;
        this.tmSkillLevelListService = tmSkillLevelListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;

        this.tmSkillLevelListGridContainer = this.enums.TM_SKILL_LEVEL_LIST_GRID_CONTAINER;
        this.tmSkillLevelListGenericName = this.enums.TM_SKILL_LEVEL_LIST_GENERIC_NAME;
        this.gridCanEdit = false;
        this.qyeryButton = false;
        this.repaintGrid = false;
        this.firstLoad = true;
        this.multipleSelection = false;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("tmSkillLevelList tip:logout");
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
            this.tmSkillLevelListGridConfig = this.listGetGridConfig( this );
        } else {
            $scope.$on( 'LANGUAGE_READY', function () {
                self.vari = self.dataService.returnLanguage();
                self.tmSkillLevelListGridConfig = self.listGetGridConfig( self );
            } );
        }

        $scope.$on('RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('DATA_DELETED_OR_REACTIVATED', function(event, arg) {
            self.createMapSource();
        });

        // this.domain.createNewDisable = true;
        // this.domain.deleteDisable = true;
        this.loadListData();
    }

    loadListData() {
        if (this.domain.newQueryExecuted) {
            this.repaintGrid = true;
            this.domain.newQueryExecuted = false;
            this.domain.currentTmSkillLevelRecordIndex = 0;
        }
        this.createMapSource();
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.tmSkillLevelGridData.slice(),
            "paginate": false
        });
        this.domain.currentGridResults = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    listGetGridConfig ( self ) {
        if (!self) {
            self = this;
        }
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.tmSkillLevelListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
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
            if (self.domain.tmSkillLevelGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedListRow == null) {
                        self.domain.setSelectedListRow(self.domain.currentGridResults[0]);
                    }
                    self.domain.currentTmSkillLevelRecordIndex = self.domain.currentGridResults.indexOf(self.domain.selectedListRow);
                    if (self.domain.currentTmSkillLevelRecordIndex >= 0) {
                        self.changeSelectedRow();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }

                if (self.repaintGrid) { // grid isn't always loading showing all data
                    self.repaintGrid = false;
                    e.component.repaint();
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedListRow = e.selectedRowsData[0];
                self.domain.currentTmSkillLevelRecordIndex = self.domain.currentGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.navigateToDetailPage();
                } else {
                    this.domain.currentTmSkillLevelRecordIndex = this.domain.currentGridResults.indexOf( e.data );
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentTmSkillLevelRecordIndex];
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
        gridConfig.stateStoring = initGridStateStoring( self, self.tmSkillLevelListGridContainer, self.tmSkillLevelListGenericName );
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.tmSkillLevelListGridContainer, self.tmSkillLevelListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tmSkillLevelListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentTmSkillLevelRecordIndex);
            }, 300);
        });
    }

    clearGridSelection() {
        this.domain.currentTmSkillLevelRecordIndex = -1;
        this.domain.selectedListRow = null;
        let dataGrid = getGridInstance(this.tmSkillLevelListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentTmSkillLevelRecordIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
        if (this.domain.currentTmSkillLevelRecordIndex == -1) {
            if (this.domain.currentGridResults.length > 0) {
                this.domain.currentTmSkillLevelRecordIndex = 0;
                this.domain.selectedListRow = this.domain.currentGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    navigateToDetailPage() {
        this.$state.go( 'app.trainingmanagement.tmskilllevel.tmskillleveldetail' );
    }
}

export default TmSkillLevelListController;
