// LINT_TAG 43F269B1A0AD3F8A41C3E877E17B77B2EA5E2EBC00C89F45082D056A756FE124
'use strict';
import $log from 'hlog';
import EventLocationController from '../eventLocation.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class EventLocationListController extends EventLocationController {
    constructor(eventLocationListService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $location, $timeout, eventLocationService, messageDialogBoxService) {
        super("eventLocationList", eventLocationService, dataService, $state, eventLocationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.eventLocationListService = eventLocationListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.eventLocationService = eventLocationService;

        this.eventLocationGridContainer = this.enums.EVENT_LOCATION_LIST_GRID_CONTAINER;
        this.eventLocationGenericName = this.enums.EVENT_LOCATION_LIST_GENERIC_NAME;

        let self = this;

        this.eventLocationListData = [];

        $scope.$on('EVENT_LOCATION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_EVENT_LOCATION_RECORD', function (event, arg) {
            self.eventLocationListData = self.domain.originalGridData;
            self.loadData();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.eventLocationListData = this.domain.originalGridData;
        } else {
            this.eventLocationListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.eventLocationListData.slice(),
            "paginate": false
        });
        this.eventLocationGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.eventLocationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.eventLocationListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.eventLocationGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.eventLocationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.eventLocationRowData) {
                        this.domain.currentSelectedRecord = self.eventLocationRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentEventLocationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentEventLocationGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentEventLocationGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.eventLocationGridContainer, self.eventLocationGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.eventLocationGridContainer, self.eventLocationGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.eventlocation.eventlocationformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default EventLocationListController;
