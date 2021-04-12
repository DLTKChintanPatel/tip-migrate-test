// LINT_TAG 677B68A879ED19A2EF7D296DAFC58A2803EF782AB5E991B8ED599835ECBD5618
'use strict';
import $log from 'hlog';
import RiMaintainLocByInspectionController from './../riMaintainLocByInspection.controller';
import GridController from './../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../../grid/grid.controller';

class RiMaintainLocByInspectionListController extends RiMaintainLocByInspectionController {
    constructor(riMaintainLocByInspectionListService, dataService, $state, rimaintainlocbyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, rimaintainlocbyinspectionservice) {
        super('riMaintainLocByInspectionList', dataService, rimaintainlocbyinspectiondomain, riMaintainLocByInspectionListService, $state, $stateParams, $q, $scope, $timeout, $location);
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
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.riMaintainLocByInspectionListGridContainer);

            self.domain.originalGridData = self.mapSource.store()._array;

            if (this.domain.riMaintainLocByInspectionGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.originalSelectedRecord = rowData;
                        this.domain.currentSelectedRecord = angular.copy(rowData);
                        this.updateReadOnly();
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.originalGridData = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.rimaintainlocbyinspection.rimaintainlocbyinspectiondetail");
                } else {
                    this.domain.originalSelectedRecord = e.data;
                    this.domain.currentSelectedRecord = angular.copy(e.data);
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.updateReadOnly();
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.scrollToSelectedListRow(e.component, self.domain.originalGridData.indexOf(e.selectedRowsData[0]));
            }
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
    }
}

export default RiMaintainLocByInspectionListController;
