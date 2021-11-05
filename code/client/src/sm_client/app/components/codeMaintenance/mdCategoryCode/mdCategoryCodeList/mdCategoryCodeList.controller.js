// LINT_TAG 872CBAB336BC65EB168F025CFF5BF6CC13721FD4A5D0ABAE4774315A8F0107D7
'use strict';

import $log from 'hlog';
import lodash from 'lodash';
import MDCategoryCodeController from './../mdCategoryCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class MDCategoryCodeListController extends MDCategoryCodeController {
    constructor(mdCategoryCodeListService, dataService, $state, mdCategoryCodeDomain, $stateParams, $q, $scope, $timeout, mdCategoryCodeService, messageDialogBoxService) {
        super('mdCategoryCodeList', dataService, mdCategoryCodeDomain, mdCategoryCodeService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.mdCategoryCodeListService = mdCategoryCodeListService;
        this.mdCategoryCodeListGridContainer = this.enums.MD_CATEGORY_CODE_LIST_GRID_CONTAINER;
        this.mdCategoryCodeListGenericName = this.enums.MD_CATEGORY_CODE_LIST_GRID_GENERIC_NAME;
        this.mdCategoryCodeListGridCanEdit = false;
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.loadData();

        $scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event) {
            self.vari = self.dataService.returnLanguage();
            self.mdCategoryCodeListGridConfig = self.listGetGridConfig(self);
        });

        $scope.$on('RECORD_CHANGED', function( event ) {
            self.changeSelectedRow();
        });

        this.domain.createMapSource();
    }

    loadData() {
        if (this.domain.mdCategoryCodeGridData && this.domain.mdCategoryCodeGridData.length > 0) {
            this.mdCategoryCodeGridData = this.domain.mdCategoryCodeGridData;
        } else {
            this.mdCategoryCodeGridData = [];
            this.domain.originalGridData = [];
        }
        this.mdCategoryCodeListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.mdCategoryCodeListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.mdCategoryCodeListGridContainer);

            if (this.domain.mdCategoryCodeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    let rowData = e.component.getSelectedRowsData(0)[0];
                    if (rowData) {
                        this.domain.currentRecordIndex = 0;
                        this.domain.currentSelectedRecord = rowData;
                        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
                    }
                } else if ( lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridData = self.domain.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self_.domain.originalGridData = items;
                            if (!self_.domain.firstLoad) {
                                self_.domain.currentRecordIndex = 0;
                                self_.setRecord(( self.domain.originalGridData[self_.domain.currentRecordIndex]), self.parentScope);
                                self_.changeSelectedRow();
                            } else {
                                self_.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.codemaintenance.mdcategorycode.mdcategorycodeformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.mdCategoryCodeListGridContainer, self.mdCategoryCodeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.mdCategoryCodeListGridContainer, self.mdCategoryCodeListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.mdCategoryCodeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.deleteDisable = (lodash.get(this.domain, "currentSelectedRecord.businessUnit", "") != this.userData.businessUnit);
    }
}

export default MDCategoryCodeListController;
