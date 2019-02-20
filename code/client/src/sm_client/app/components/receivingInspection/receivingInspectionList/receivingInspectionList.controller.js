// LINT_TAG 56A70DB707679C35FDC0EB44F8D355CF14CD350B7DF10F9C9764D0A4919BFDA9
'use strict';
import $log from 'hlog';
import ReceivingInspectionController from '../receivingInspection.controller'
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
    constructor(receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $location, $timeout, receivingInspectionService, messageDialogBoxService) {
        super("receivingInspectionList", receivingInspectionListService, dataService, $state, receivingInspectionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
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

        let self = this;

        $scope.$on('RECEIVING_INSPECTION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.receivingInspectionListData ? this.domain.receivingInspectionListData.slice() : [],
            paginate: false
        });
        this.receivingInspectionGridConfig = this.getListGridConfig(this);

        this.queryArg = {
            queryType: 'RI',
            accessName: '',
            useDefault: true,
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
        if(!params) {
            params = {};
        }
        params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
        params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
        params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
        params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
        params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
        params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
        if ( this.domain.queryCheckBoxData.skippable ) {
            params.skippable = "T";
        } else if ( this.domain.queryCheckBoxData.skippable === false) {
            params.skippable = "F";
        }
        let self = this;
        this.receivingInspectionListService.queryRIList(params).then( data => {
            $log.info("queryRIList result: ", data);
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.clear();
                self.domain.receivingInspectionListData = data.riRecords;
                self.mapSource = new DevExpress.data.DataSource({
                    store: self.domain.receivingInspectionListData,
                    paginate: false
                });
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
                    let receivingInspectionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionRowData) {
                        this.domain.currentSelectedRI = receivingInspectionRowData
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
                                self.domain.currentSelectedRI = self.domain.currentReceivingInspectionGridResults[self.domain.currentRIIndex];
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
            if (gridDoubleClick(e)) {
                this.$state.go('app.receivinginspection.receivinginspectionidentification');
            } else {
                this.domain.currentSelectedRI = e.data
                this.domain.currentRIIndex = this.domain.receivingInspectionListData.indexOf(e.data);
                this.domain.modifiedRiIdentRec = {};
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default ReceivingInspectionListController;
