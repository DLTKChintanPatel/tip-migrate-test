// LINT_TAG 8D3141FD4D2252696B6726F21EF9EA15A23686D171A142DBD5E86D01DB839D73
'use strict';
import $log from 'hlog';
import CAHumanFactoryCategoryController from './../caHumanFactoryCategory.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../../../grid/grid.controller';

class CAHumanFactoryCategoryListController extends CAHumanFactoryCategoryController {
    constructor(caHumanFactoryCategoryListService, dataService, $state, cahumanfactorycategorydomain, $stateParams, $q, $scope, $location, $timeout, cahumanfactorycategoryservice) {
        super('caHumanFactoryCategoryList', dataService, cahumanfactorycategorydomain, caHumanFactoryCategoryListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.caHumanFactoryCategoryListService = caHumanFactoryCategoryListService;
        this.caHumanFactoryCategoryService = cahumanfactorycategoryservice;
        this.domain = cahumanfactorycategorydomain;
        this.caHumanFactoryCategoryListGridContainer = this.enums.APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.caHumanFactoryCategoryListGenericName = this.enums.APPROVAL_GROUP_LIST_GENERIC_NAME;
        this.caHumanFactoryCategoryListGridCanEdit = false;
        this.caHumanFactoryCategoryGridData = [];
        this.warningMessage = "";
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

        let self1 = this;
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.caHumanFactoryCategoryListGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ) {
            self1.changeSelectedRow();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.caHumanFactoryCategoryGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.caHumanFactoryCategoryGridData && this.domain.caHumanFactoryCategoryGridData.length > 0) {
            this.caHumanFactoryCategoryGridData = this.domain.caHumanFactoryCategoryGridData;
        } else {
            this.caHumanFactoryCategoryGridData = [];
            this.domain.originalGridData = [];
        }
        this.caHumanFactoryCategoryListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caHumanFactoryCategoryListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.caHumanFactoryCategoryListGridContainer);

            if (this.domain.caHumanFactoryCategoryGridData.length > 0) {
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

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridData = self.mapSource.store()._array;

                let self_ = this;
                if (filter || sortOptions) {
                    self_.mapSource.load()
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
        gridConfig.onSelectionChanged = ( e ) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.cahumanfactorycategory.cahumanfactorycategoryformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caHumanFactoryCategoryListGridContainer, self.caHumanFactoryCategoryListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caHumanFactoryCategoryListGridContainer, self.caHumanFactoryCategoryListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.caHumanFactoryCategoryListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}

export default CAHumanFactoryCategoryListController;
