// LINT_TAG 3C51D53AF07041747F33647E54BC63B0DE05D3759B52202437B75C9580D5E61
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
        if ($stateParams.data) {
            this.passedQuery = $stateParams.data.params;
            $log.info("passedQuery: ", this.passedQuery);
        }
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

        if (this.passedQuery) {
            this.handleQuery(angular.copy(this.passedQuery));
        }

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

    handleQuery (params, qsource) {
        if (!params) {
            return;
        }
        if (qsource == 'QF') {
            this.domain.qfQuery = angular.copy(params);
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
        if (this.passedQuery) {
            params.waitingInspection = false;
            params.startedInspection = false;
            params.completedInspection = false;
            params.waitingSourceInspection = false;
            params.startedSourceInspection = false;
            params.completedSourceInspection = false;
            this.passedQuery = null;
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
                if (this.passedQuery) {
                    this.passedQuery = null;
                }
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
                    self.initializeRiIdentificationFields();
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
                        self.initializeRiIdentificationFields();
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
                                self.initializeRiIdentificationFields();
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
            self.doubleClicked = false;
            if (gridDoubleClick(e)) {
                self.doubleClicked = true;
                self.domain.modifiedRiIdentRec = {};
                self.$state.go('app.receivinginspection.receivinginspectionidentification');
            } else {
                self.domain.currentSelectedRI = e.data;
                self.domain.currentRIIndex = self.domain.receivingInspectionListData.indexOf(e.data);
                self.changeSelectedRow();
                self.timeout(() => {
                    if (!self.doubleClicked) {
                        self.initializeRiIdentificationFields();
                    }
                }, 350);
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            this.domain.allSelectedListRows = e.selectedRowsData;
        };

        return gridConfig;
    }

    initializeRiIdentificationFields() {
        let params = {
            "risn":         this.domain.currentSelectedRI.risn,
            "businessUnit": this.userData.businessUnit
        };
        this.receivingInspectionListService.getRIIdent(params).then(data => {
            $log.info("getRIIdent results: ", data);
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.formatDate(data.riRecord);
                this.domain.riIdentRec = data;
                this.domain.modifiedRiIdentRec = angular.copy(this.domain.riIdentRec);
            }
        });
        this.isFieldsReadOnly = this.domain.isScreenReadOnly || this.objectIsEmpty(this.domain.currentSelectedRI) || this.getInspStatus() == 'W';
    }

    formatDate(riRecord) {
        riRecord.dateInsp = riRecord.dateInsp ? new Date(riRecord.dateInsp) : null;
        riRecord.dateCreated = riRecord.dateCreated ? new Date(riRecord.dateCreated) : null;
    }
}

export default ReceivingInspectionListController;
