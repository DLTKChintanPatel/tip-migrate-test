// LINT_TAG C54D0B507A44691DF4A987E42AA15614CEA693C573E00191E4376986BA7C2E14
'use strict';
import $log from 'hlog';
import RiMaintainLocByInspectionController from './../riMaintainLocByInspection.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class RiMaintainLocByInspectionListController extends RiMaintainLocByInspectionController {
    constructor(riMaintainLocByInspectionListService, dataService, $state, rimaintainlocbyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, rimaintainlocbyinspectionservice, messageDialogBoxService) {
        super('riMaintainLocByInspectionList', dataService, rimaintainlocbyinspectiondomain, riMaintainLocByInspectionListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.riMaintainLocByInspectionListService = riMaintainLocByInspectionListService;
        this.riMaintainLocByInspectionService = rimaintainlocbyinspectionservice;
        this.domain = rimaintainlocbyinspectiondomain;
        this.riMaintainLocByInspectionListGridContainer = this.enums.RI_PRIORITY_BY_INSPECTION_LIST_GRID_CONTAINER;
        this.riMaintainLocByInspectionListGenericName = this.enums.RI_PRIORITY_BY_INSPECTION_LIST_GENERIC_NAME;
        this.riMaintainLocByInspectionListGridCanEdit = false;
        this.riMaintainLocByInspectionGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.timeout = $timeout;
        this.loadData();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.riMaintainLocByInspectionListGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ) {
            self1.changeSelectedRow();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.riMaintainLocByInspectionGridData,
            "paginate": false
        });

        this.domain.firstLoad = true;
    }

    loadData() {
        if (this.domain.riMaintainLocByInspectionGridData) {
            this.riMaintainLocByInspectionGridData = this.domain.riMaintainLocByInspectionGridData;
        } else {
            this.riMaintainLocByInspectionGridData = [];
        }
        this.riMaintainLocByInspectionListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.riMaintainLocByInspectionListService.getListGridColumns(this.vari[0], this.segmentTypeList);
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e, true);

            if (self.domain.riMaintainLocByInspectionGridData && self.domain.riMaintainLocByInspectionGridData.length > 0) {
                if (self.domain.firstLoad) {
                    self.domain.firstLoad = false;
                    self.domain.originalGridData = self.mapSource.store()._array;

                    let keys = e.component.getSelectedRowKeys();
                    if ( keys.length == 0 && (self.domain.currentSelectedRecord == null || Object.keys(self.domain.currentSelectedRecord).length === 0) ) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.originalSelectedRecord = self.domain.originalGridData[0];
                        self.domain.currentSelectedRecord = angular.copy(self.domain.originalGridData[0]);
                    } else  {
                        self.domain.currentRecordIndex = self.domain.originalGridData.findIndex(row => self.domain.currentSelectedRecord && row.risn == self.domain.currentSelectedRecord.risn);
                    }

                    self.changeSelectedRow();
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.originalGridData = self.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }

            e.component.endUpdate();
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.rimaintainlocbyinspection.rimaintainlocbyinspectiondetail");
                } else {
                    this.domain.originalSelectedRecord = e.data;
                    this.domain.currentSelectedRecord = angular.copy(e.data);
                    this.domain.currentRecordIndex = this.domain.originalGridData.findIndex(row => row.risn == e.data.risn);
                    this.changeSelectedRow();
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.originalSelectedRecord =  e.selectedRowsData[0];
                self.domain.currentSelectedRecord = angular.copy(e.selectedRowsData[0]);
                this.domain.currentRecordIndex = this.domain.originalGridData.findIndex(row => row.risn == e.selectedRowsData[0].risn);
            } else {
                self.clearGridSelection();
            }
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.riMaintainLocByInspectionListGridContainer, self.riMaintainLocByInspectionListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riMaintainLocByInspectionListGridContainer, self.riMaintainLocByInspectionListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riMaintainLocByInspectionListGridContainer);
        dataGrid.selectRows(this.domain.originalSelectedRecord, false);
        this.updateReadOnly();
        this.timeout(()=> {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        }, 300);
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        this.domain.originalSelectedRecord = null;
        let dataGrid = getGridInstance(this.riMaintainLocByInspectionListGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.originalGridData.findIndex(row => this.domain.currentSelectedRecord && row.risn == this.domain.currentSelectedRecord.risn);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.originalGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.originalSelectedRecord =  this.domain.originalGridData[0];
                this.domain.currentSelectedRecord = angular.copy(this.domain.originalGridData[0]);
            } else {
                this.clearGridSelection();
            }
        }

        this.changeSelectedRow();
    }
}

export default RiMaintainLocByInspectionListController;
