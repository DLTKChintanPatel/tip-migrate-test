// LINT_TAG F5220E35AD691860E305228A91FA36038E5DA55278EE48E49350DBB3827961DD
'use strict';
import $log from 'hlog';
import ChLetterTypeController from '../chLetterType.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../../../grid/grid.controller';

class ChLetterTypeListController extends ChLetterTypeController {
    constructor(chLetterTypeListService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $location, $timeout, chLetterTypeService, messageDialogBoxService) {
        super("chLetterTypeList", chLetterTypeService, dataService, $state, chLetterTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chLetterTypeListService = chLetterTypeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chLetterTypeService = chLetterTypeService;

        this.chLetterTypeGridContainer = this.enums.CH_LETTER_TYPE_LIST_GRID_CONTAINER;
        this.chLetterTypeGenericName = this.enums.CH_LETTER_TYPE_LIST_GENERIC_NAME;

        let self = this;

        this.chLetterTypeListData = [];

        $scope.$on('CH_LETTER_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_CH_LETTER_TYPE_RECORD', function (event, arg) {
            self.chLetterTypeListData = self.domain.originalGridData;
            self.loadGridData();
        });

        if (this.domain.loadGrid) {
            this.domain.loadGrid = false;
            this.loadData();
        } else {
            this.loadGridData();
        }
    }

    loadData() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "queryLbu":     this.showChildBUCheckBox()
        };
        this.chLetterTypeListService.getChLetterTypeList(params).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let modifiedData = data.chLetterTypeList.map(row => {
                    return this.convertStringToBoolean(row);
                });
                this.domain.originalGridData = modifiedData;
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        if (this.domain.originalGridData) {
            this.chLetterTypeListData = this.domain.originalGridData;
        } else {
            this.chLetterTypeListData = [];
        }
        this.domain.loadIntroductionMemo = true;
        this.domain.loadClosingMemo = true;
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.chLetterTypeListData.slice(),
            "paginate": false
        });
        this.chLetterTypeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.chLetterTypeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chLetterTypeListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.chLetterTypeGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.chLetterTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.chLetterTypeRowData) {
                        this.domain.currentSelectedRecord = self.chLetterTypeRowData;
                        this.domain.modifiedRecord = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentChLetterTypeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentChLetterTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentChLetterTypeGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.chLetterTypeGridContainer, self.chLetterTypeGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.chLetterTypeGridContainer, self.chLetterTypeGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.chlettertype.chlettertypegeneral');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.modifiedRecord = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.domain.loadIntroductionMemo = true;
                this.domain.loadClosingMemo = true;
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default ChLetterTypeListController;
