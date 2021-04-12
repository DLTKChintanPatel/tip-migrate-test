// LINT_TAG E00106E6DE763A7C07DBEECBC6AAF35038C0955538A6F4879116FEB3CD7BBD21
'use strict';
import $log from 'hlog';
import InspectionLevelToLotQtyController from '../inspectionLevelToLotQty.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    getAllSortOptions
} from './../../../grid/grid.controller';

class InspectionLevelListController extends InspectionLevelToLotQtyController {
    constructor(inspectionLevelListService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $location, $timeout, riinspectionLevelToLotQtyService, messageDialogBoxService, riinspectionLevelListService) {
        super("riinspectionLevelList", riinspectionLevelToLotQtyService, dataService, $state, riinspectionLevelToLotQtyDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.inspectionLevelListService = riinspectionLevelListService;
        this.parentScope = $scope.$parent.$parent;
        this.inspectionLevelToLotQtyService = riinspectionLevelToLotQtyService;
        this.inspectionLevelListGridContainer = "ri" + this.enums.INSPECTION_LEVEL_LIST_GRID_CONTAINER;
        this.inspectionLevelListGenericName = "ri" + this.enums.INSPECTION_LEVEL_LIST_GRID_GENERIC_NAME;
        this.inspectionLevelHistoryGridContainer = "ri" + this.enums.INSPECTION_LEVEL_HISTORY_GRID_CONTAINER;
        this.inspectionLevelHistoryGenericName = "ri" + this.enums.INSPECTION_LEVEL_HISTORY_GRID_GENERIC_NAME;
        this.domain.inspectionLevelGridData = [];
        let self = this;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        this.domain.isScreenReadOnly = this.domain.accessType != 'E';

        // if(!this.$state.previousState.name.includes("app.riinspectionlevel")) {
        //     this.loadAuditTypeListGridData();
        // }
        this.loadInspectionLevelList().then(() => {
            this.domain.createMapSource();
            this.loadData();
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "inspectionLevelList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );

        this.scope.$on('INSPECTION_LEVEL_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.scope.$on('UPDATED_INSPECTION_LEVEL_LIST', (event, arg) => {
            getGridInstance(this.inspectionLevelListGridContainer).refresh();
        });
    }

    loadData() {
        this.inspectionLevelListCurrentGridConfig = this.getInspectionLevelListCurrentGridConfig(this);
    }

    getInspectionLevelListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.inspectionLevelListService.getInspectionLevelListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.inspectionLevelListGridContainer);

            if (this.domain.inspectionLevelGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.inspectionLevelRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.inspectionLevelRowData) {
                        this.domain.currentSelectedRecord = self.inspectionLevelRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                        this.changeSelectedRow();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.inspectionLevelGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.inspectionLevelGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.inspectionLevelGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.inspectionLevelListGridContainer, self.inspectionLevelListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.inspectionLevelListGridContainer, self.inspectionLevelListGenericName, self.inspectionLevelListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riinspectionleveltolotqty.inspectionlevellotqtyrel');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.inspectionLevelGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.inspectionLevelListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        let element = dataGrid.getRowElement(dataGrid.getRowIndexByKey(this.domain.currentSelectedRecord));
        dataGrid.getScrollable().scrollToElement(element);
    }
}

export default InspectionLevelListController;
