// LINT_TAG 6EA82642066D918212DCD59DD9FDF793D5E122915C6C7A448E791D2E58A057A4
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

class ReceivingInspectionListController extends ReceivingInspectionController {
    constructor(receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService, notificationService) {
        super("receivingInspectionList", receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, true, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionListService = receivingInspectionListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.receivingInspectionGridContainer = this.enums.RECEIVING_INSPECTION_LIST_GRID_CONTAINER;
        this.receivingInspectionGenericName = this.enums.RECEIVING_INSPECTION_LIST_GENERIC_NAME;
        this.savedQuery = null;

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.receivingInspectionListData ? this.domain.receivingInspectionListData.slice() : [],
            "paginate": false
        });
        this.receivingInspectionGridConfig = this.getListGridConfig(this);

        this.queryArg = {
            "queryType":    'RI',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.handleQuery,
            "autoLoad":     true,
            "ctx":          this
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        }
    }

    handleQuery (params) {
        if (!params) {
            return;
        }
        // 868 is the inspection status, 862 is inspection origin, the checkboxes cover both
        if (params.conditions && (params.conditions.includes(':868,') || params.conditions.includes(':862,'))) {
            this.domain.queryCheckBoxData.waitingInspection = false;
            this.domain.queryCheckBoxData.startedInspection = false;
            this.domain.queryCheckBoxData.completedInspection = false;
            this.domain.queryCheckBoxData.waitingSourceInspection = false;
            this.domain.queryCheckBoxData.startedSourceInspection = false;
            this.domain.queryCheckBoxData.completedSourceInspection = false;
        } else {
            params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
            params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
            params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
            params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
            params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
            params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
        }
        if ( this.domain.queryCheckBoxData.skippable ) {
            params.skippable = "T";
        } else if ( this.domain.queryCheckBoxData.skippable === false) {
            params.skippable = "F";
        }
        this.savedQuery = angular.copy(params);
        this.loadRIListGrid(params);
    }

    loadRIListGrid(params) {
        let self = this;
        $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        this.receivingInspectionListService.queryRIList(params).then( data => {
            $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info("queryRIList result: ", data);
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.clear();
                self.domain.receivingInspectionListData = data.riRecords;
                self.mapSource = new DevExpress.data.DataSource({
                    "store":    self.domain.receivingInspectionListData,
                    "paginate": false
                });
                if ( self.domain.receivingInspectionListData && self.domain.receivingInspectionListData.length > 0 ) {
                    self.domain.currentSelectedRI = self.domain.receivingInspectionListData[0];
                    self.domain.currentRIIndex = 0;
                    self.changeSelectedRow();
                }
            }
        });
    }

    warningClickOk() {
        // nothing at the moment
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.receivingInspectionGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRI, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionListService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            $log.info('onContentReady');
            e.component.beginUpdate();
            superOnContentReady(e, true);
            let dataGrid = getGridInstance(self.receivingInspectionGridContainer);

            if (self.domain.receivingInspectionListData && self.domain.receivingInspectionListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRI;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || Object.keys(lastSelectedRow).length === 0)) {
                    e.component.selectRowsByIndexes(0);
                    let receivingInspectionRowData = e.component.getSelectedRowsData(0)[0];
                    if (receivingInspectionRowData) {
                        self.domain.currentSelectedRI = receivingInspectionRowData;
                        self.domain.currentRIIndex = 0;
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentReceivingInspectionGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentReceivingInspectionGridResults = items;
                            if (!self.domain.firstRILoad) {
                                self.domain.currentRIIndex = 0;
                                self.domain.currentSelectedRI = self.domain.currentReceivingInspectionGridResults[self.domain.currentRIIndex];
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRILoad = false;
                            }
                        });
                }
            }
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.receivingInspectionGridContainer, self.receivingInspectionGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.receivingInspectionGridContainer, self.receivingInspectionGenericName, self.gridConfigList, self.vari[0]);
            let mr = {
                "location": "before",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshList();
                    },
                },
                "style": "padding-bottom: 6px"
            };
            e.toolbarOptions.items.unshift(mr);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                self.$state.go('app.receivinginspection.receivinginspectionidentification');
            } else {
                self.domain.currentSelectedRI = e.data;
                self.domain.currentRIIndex = self.domain.receivingInspectionListData.indexOf(e.data);
                self.domain.modifiedRiIdentRec = {};
                self.changeSelectedRow();
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.allSelectedListRows = e.selectedRowsData;
        };

        return gridConfig;
    }
}

export default ReceivingInspectionListController;
