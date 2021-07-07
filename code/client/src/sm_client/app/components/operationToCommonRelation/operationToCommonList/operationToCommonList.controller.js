// LINT_TAG B1857D4B5884A095754A5AF52E562D577E0E0B7308FBB457A4106F4124950527
'use strict';
import $log from 'hlog';
import OperationToCommonRelationController from '../operationToCommonRelation.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring, getAllSortOptions } from '../../grid/grid.controller';

class OperationToCommonListController extends OperationToCommonRelationController {
    constructor ( operationToCommonListService, dataService, $state, operationtocommonrelationdomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'operationToCommonList', dataService, operationtocommonrelationdomain, operationToCommonListService, $state, $stateParams, $q, $scope, $timeout, $location );
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.operationToCommonListService = operationToCommonListService;
        this.domain = operationtocommonrelationdomain;
        this.queryButton = false;
        this.operationToCommonListGridContainer = this.enums.OPERATION_TO_COMMON_LIST_GRID_CONTAINER;
        this.operationToCommonListGenericName = this.enums.OPERATION_TO_COMMON_LIST_GENERIC_NAME;
        this.operationToCommonListGridCanEdit = false;
        this.operationToCommonListGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.firstLoad = true;
        this.operationToCommonListGridConfig = this.listGetGridConfig( this );
        let self1 = this;
        $scope.$on( 'LANGUAGE_READY', function ( event, arg ) {
            self1.vari = self.dataService.returnLanguage();
        } );
        $scope.$on( 'OPERATION_RECORD_CHANGED', function ( event, arg ) {
            self1.changeSelectedRow();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "opCodeToCommonCriteria tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );
        this.loadData();
    }

    loadData () {
        this.firstLoad = true;
        if (!this.domain.operationToCommonGridData) {
            this.domain.operationToCommonGridData = [];
        }
        this.createMapSource();
    }

    listGetGridConfig ( self ) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.operationToCommonListService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            $log.info( 'onContentReady', e );
            if (self.domain.operationToCommonGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && angular.equals(self.domain.currentSelectedOperationRecord, {})) {
                        self.domain.currentSelectedOperationRecord = self.domain.currentOperationToCommonGridResults[0];
                    }
                    self.domain.currentRecordIndex = self.domain.currentOperationToCommonGridResults.indexOf(self.domain.currentSelectedOperationRecord);
                    if (self.domain.currentRecordIndex >= 0) {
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

                    self.domain.currentOperationToCommonGridResults = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.currentOperationToCommonGridResults = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedOperationRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.currentOperationToCommonGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToRelTab();
                } else {
                    self.domain.currentSelectedOperationRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.currentOperationToCommonGridResults.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.operationToCommonListGridContainer, self.operationToCommonListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.operationToCommonListGridContainer, self.operationToCommonListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow () {
        let dataGrid = getGridInstance( this.operationToCommonListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedOperationRecord, false ).then(() => {
            setTimeout(()=> {
                this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
            }, 300);
        });
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.operationToCommonGridData.slice(),
            "paginate": false
        });
        this.domain.currentOperationToCommonGridResults = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.currentOperationToCommonGridResults.indexOf(this.domain.currentSelectedOperationRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.currentOperationToCommonGridResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedOperationRecord = this.domain.currentOperationToCommonGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.changeSelectedRow();
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedOperationRecord = {};
        let dataGrid = getGridInstance(this.operationToCommonListGridContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }
}

export default OperationToCommonListController;
