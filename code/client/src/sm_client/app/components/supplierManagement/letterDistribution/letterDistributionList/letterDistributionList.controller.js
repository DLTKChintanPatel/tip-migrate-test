// LINT_TAG 4563001D9A1687B6A01626AD334C3AD24447A6D791D8FEBF426B80BC5A70D01E
'use strict';
import $log from 'hlog';
import LetterDistributionController from '../letterDistribution.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from '../../../grid/grid.controller';

class LetterDistributionListController extends LetterDistributionController {
    constructor(letterDistributionListService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, letterDistributionService, messageDialogBoxService) {
        super("letterdistributionlist", letterDistributionService, dataService, $state, letterDistributionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.letterDistributionListService = letterDistributionListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = letterDistributionDomain;
        this.messageDialogBoxService = messageDialogBoxService;

        this.letterDistributionGridContainer = this.enums.SUPPLIER_LETTER_DISTRIBUTION_GRID_CONTAINER;
        this.letterDistributionGenericName = this.enums.SUPPLIER_LETTER_DISTRIBUTION_GENERIC_NAME;

        let self = this;
        $scope.$on('LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        });

        this.letterDistributionListData = [];

        $scope.$on('LETTER_DISTRIBUTION_RECORD_CHANGED', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_LETTER_DISTRIBUTION_RECORD', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.letterDistributionListData = this.domain.originalGridData;
            this.letterDistributionListData.forEach(letterDistribution => {
                let supplierTypeObj = this.domain.supplierTypeList.find(supplierTypeItem => {
                    if (letterDistribution.supplierType === null) {
                        return "";
                    }
                    return letterDistribution.supplierType == supplierTypeItem.vendorType || letterDistribution.supplierType.vendorType == supplierTypeItem.vendorType;
                }) || {};
                letterDistribution.supplierTypeDesc = supplierTypeObj.vendorTypeDesc || "";

                let setupTypeObj = this.domain.letterSetupTypeList.find(setupTypeItem => {
                    if (letterDistribution.setupType === null) {
                        return "";
                    }
                    return letterDistribution.setupType == setupTypeItem.configName || letterDistribution.setupType.configName == setupTypeItem.configName;
                }) || {};

                letterDistribution.setupType = setupTypeObj.configName || "";

                let srCategoryObj = this.domain.srCategoryList.find(srCategoryItem => {
                    if (letterDistribution.srCategory === null) {
                        return "";
                    }
                    return letterDistribution.srCategory == srCategoryItem.srCategory || letterDistribution.srCategory.srCategory == srCategoryItem.srCategory;
                }) || {};

                letterDistribution.srCategory = srCategoryObj.srCategory || "";
            });
        } else {
            this.letterDistributionListData = [];
        }
        this.letterDistributionGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.letterDistributionGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.letterDistributionListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.letterDistributionGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.letterDistributionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.letterDistributionRowData) {
                        this.domain.currentSelectedRecord = self.letterDistributionRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentLetterDistributionGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentLetterDistributionGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentLetterDistributionGridResults[self.domain.currentRecordIndex]);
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
        gridConfig.stateStoring = initGridStateStoring(self, self.letterDistributionGridContainer, self.letterDistributionGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.letterDistributionGridContainer, self.letterDistributionGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.suppliermanagement.letterdistribution.letterdistributionformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        return gridConfig;
    }
}

export default LetterDistributionListController;
