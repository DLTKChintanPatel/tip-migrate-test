// LINT_TAG 91E24AB94A8B3AFC9F24232FD0BC01CE6F094D5EA8888538D090892E6E3486BC
'use strict';
import $log from 'hlog';
import InspectionLevelController from '../inspectionLevel.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class InspectionLevelListController extends InspectionLevelController {
    constructor(inspectionLevelListService, dataService, $state, inspectionLevelDomain, $stateParams, $q, $scope, $location, $timeout, inspectionLevelService) {
        super("inspectionLevelList", inspectionLevelService, dataService, $state, inspectionLevelDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.inspectionLevelListService = inspectionLevelListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.inspectionLevelService = inspectionLevelService;

        this.inspectionLevelGridContainer = this.enums.INSPECTION_LEVEL_LIST_GRID_CONTAINER;
        this.inspectionLevelGenericName = this.enums.INSPECTION_LEVEL_LIST_GENERIC_NAME;

        let self = this;

        this.inspectionLevelListData = [];

        $scope.$on('INSPECTION_LEVEL_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_INSPECTION_LEVEL_RECORD', function (event, arg) {
            self.inspectionLevelListData = self.domain.originalGridData;
            self.loadGridData();
        });
        this.loadGridData();
        if (this.domain.loadData) {
            this.domain.loadData = false;
            this.loadData();
        }
    }

    loadData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.inspectionLevelListService.getInspectionLevel(params).then(data => {
            if (data.message) {
                this.scope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
            } else {
                this.domain.originalGridData = data.inspectionLevelList;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        if (this.domain.originalGridData) {
            this.inspectionLevelListData = this.domain.originalGridData;
        } else {
            this.inspectionLevelListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.inspectionLevelListData.slice(),
            "paginate": false
        });
        this.inspectionLevelGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.inspectionLevelGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.inspectionLevelListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.inspectionLevelGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.inspectionLevelRowData) {
                        this.domain.currentSelectedRecord = self.inspectionLevelRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentInspectionLevelGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentInspectionLevelGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentInspectionLevelGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inspectionLevelGridContainer, self.inspectionLevelGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inspectionLevelGridContainer, self.inspectionLevelGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.inspectionlevel.inspectionlevelformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default InspectionLevelListController;
