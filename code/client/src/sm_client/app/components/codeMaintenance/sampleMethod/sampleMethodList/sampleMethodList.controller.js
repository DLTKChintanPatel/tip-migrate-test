// LINT_TAG E5F70F7B340EDFB1FDECFD22DD64005C3F333CDB58ABBCEEA7E79EE248E2F042
'use strict';
import $log from 'hlog';
import SampleMethodController from '../sampleMethod.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../grid/grid.controller';

class SampleMethodListController extends SampleMethodController {
    constructor(sampleMethodListService, dataService, $state, sampleMethodDomain, $stateParams, $q, $scope, $location, $timeout, sampleMethodService) {
        super("sampleMethodList", sampleMethodService, dataService, $state, sampleMethodDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.sampleMethodListService = sampleMethodListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sampleMethodService = sampleMethodService;

        this.sampleMethodGridContainer = this.enums.SAMPLE_METHOD_LIST_GRID_CONTAINER;
        this.sampleMethodGenericName = this.enums.SAMPLE_METHOD_LIST_GENERIC_NAME;

        let self = this;

        this.sampleMethodListData = [];

        $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_SAMPLE_METHOD_RECORD', function (event, arg) {
            self.sampleMethodListData = self.domain.originalGridData;
            $timeout(()=>{
                self.loadGridData();
            }, 0);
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
        this.sampleMethodListService.getSampleMethod(params).then(data => {
            if (data.message) {
                this.scope.$emit("SET_WARNING_MESS", data.message);
                angular.element('#warningMess').modal('show');
            } else {
                let modifiedData = data.sampleMethodList.map(row => {
                    row.samplForRiTrace = row.samplForRiTrace == 'T' ? true : false;
                    row.samplForIpTrace = row.samplForIpTrace == 'T' ? true : false;
                    return row;
                });
                this.domain.originalGridData = modifiedData;
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = {};
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        if (this.domain.originalGridData) {
            this.sampleMethodListData = this.domain.originalGridData;
        } else {
            this.sampleMethodListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.sampleMethodListData.slice(),
            "paginate": false
        });
        this.sampleMethodGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sampleMethodGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.sampleMethodListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.sampleMethodGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.sampleMethodRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.sampleMethodRowData) {
                        this.domain.currentSelectedRecord = self.sampleMethodRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSampleMethodGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSampleMethodGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentSampleMethodGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.sampleMethodGridContainer, self.sampleMethodGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.sampleMethodGridContainer, self.sampleMethodGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.samplemethod.samplemethodformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default SampleMethodListController;
