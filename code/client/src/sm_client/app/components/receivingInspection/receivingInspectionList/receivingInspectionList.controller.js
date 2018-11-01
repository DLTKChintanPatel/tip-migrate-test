// LINT_TAG 79697FF6951948D19686839B6E07911EFADB6353C0645BB977A8193B7DDC590B
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller'
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';

class ReceivingInspectionListController extends ReceivingInspectionController {
    constructor(receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService) {
        super("receivingInspectionList",receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope,$timeout)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.receivingInspectionListService = receivingInspectionListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.receivingInspectionService = receivingInspectionService;

        this.receivingInspectionGridContainer = this.enums.RECEIVING_INSPECTION_LIST_GRID_CONTAINER;
        this.receivingInspectionGenericName = this.enums.RECEIVING_INSPECTION_LIST_GENERIC_NAME;

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.receivingInspectionListData.slice(),
            paginate: false
        });
        this.receivingInspectionGridConfig = this.getListGridConfig(this);

        this.queryArg = {
            queryType: 'RI',
            accessName: '',
            useDefault: false,
            loadFunction: this.loadRIListGrid,
            autoLoad: true,
            ctx: this
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });
    }

    loadRIListGrid(params) {
        console.log("RI params: ",params);
        console.log("CheckBoxes: ", this.domain.queryCheckBoxData);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.receivingInspectionGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRI, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.receivingInspectionListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.receivingInspectionGridContainer);

            if (this.domain.receivingInspectionListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRI;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionRowData) {
                        this.domain.currentSelectedRI = self.receivingInspectionRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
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
                                self.setRecord(self.domain.currentReceivingInspectionGridResults[self.domain.currentRIIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRILoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.receivingInspectionGridContainer, self.receivingInspectionGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.receivingInspectionGridContainer, self.receivingInspectionGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            this.domain.currentSelectedRI = e.data
            this.domain.currentRIIndex = this.domain.receivingInspectionListData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }
}

export default ReceivingInspectionListController;
