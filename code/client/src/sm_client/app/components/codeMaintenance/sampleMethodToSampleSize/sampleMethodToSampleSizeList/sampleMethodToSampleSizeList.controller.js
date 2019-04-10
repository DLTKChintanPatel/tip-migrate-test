// LINT_TAG 2E46FE9E17221DB8A7E6F58275C8F53B562E653A3B151BC667D2AC159BF01355
'use strict';
import $log from 'hlog';
import SampleMethodToSampleSizeController from '../sampleMethodToSampleSize.controller'
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class SampleMethodToSampleSizeListController extends SampleMethodToSampleSizeController {
    constructor(sampleMethodToSampleSizeListService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $location, $timeout, sampleMethodToSampleSizeService, messageDialogBoxService) {
        super("sampleMethodToSampleSizeList", sampleMethodToSampleSizeService, dataService, $state, sampleMethodToSampleSizeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.sampleMethodToSampleSizeListService = sampleMethodToSampleSizeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.sampleMethodToSampleSizeService = sampleMethodToSampleSizeService;

        this.sampleMethodGridContainer = this.enums.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER;
        this.sampleMethodGenericName = this.enums.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME;
        this.sampleMethodGridConfig = this.getListGridConfig(this);

        let self = this;

        this.sampleMethodToSampleSizeListData = [];

        $scope.$on('SAMPLE_METHOD_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.loadGridData();
    }

    loadGridData() {
        let sampleMethodListData;
        if (this.domain.originalGridData) {
            sampleMethodListData = this.domain.originalGridData;
        } else {
            sampleMethodListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            store: sampleMethodListData.slice(),
            paginate: false
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sampleMethodGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.sampleMethodToSampleSizeListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.sampleMethodGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let sampleMethodRowData = e.component.getSelectedRowsData(0)[0];
                    if (sampleMethodRowData) {
                        this.domain.currentSelectedRecord = sampleMethodRowData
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
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview');
            }
            this.domain.currentSelectedRecord = e.data
            this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }
}

export default SampleMethodToSampleSizeListController;
