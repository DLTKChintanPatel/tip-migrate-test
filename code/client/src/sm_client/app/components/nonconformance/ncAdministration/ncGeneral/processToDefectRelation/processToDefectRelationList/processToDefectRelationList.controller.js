// LINT_TAG 7C3032EE3B5856A3D76766615C204A3430491D52BE8C694F6E48B4291B8A62A5
'use strict';
import $log from 'hlog';
import processToDefectRelationController from '../processToDefectRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick, getAllSortOptions, initGridStateStoring, getToolBarConfig } from '../../../../../grid/grid.controller';

class processToDefectRelationListController extends processToDefectRelationController {
    constructor(processToDefectRelationListService, dataService, $state, peocesstodefectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('processToDefectRelationList', dataService, peocesstodefectrelationdomain, processToDefectRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = peocesstodefectrelationdomain;
        this.processToDefectRelationListService = processToDefectRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.processListGridData = [];
        this.gridListContainer = this.enums.PROCESS_TO_DEFECT_RELATION_LIST_GRID_CONTAINER;
        this.processListGenericName = this.enums.PROCESS_TO_DEFECT_RELATION_LIST_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROCESS_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("processToDefectRelationList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.activate();
    }

    activate() {
        this.firstLoad = true;
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.processList.slice(),
            "paginate": false
        });
        this.domain.processListGridData = this.domain.mapSource.store()._array.slice();
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProcess, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.selectedProcessIndex);
        });
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.processList.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.selectedProcess == null) {
                        self.domain.selectedProcess = self.domain.processListGridData[0];
                    }
                    self.domain.selectedProcessIndex = self.domain.processListGridData.indexOf(self.domain.selectedProcess);
                    if (self.domain.selectedProcessIndex >= 0) {
                        self.updateGridRow();
                        self.getProcessData(self.domain.selectedProcess);
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.processListGridData = self.domain.mapSource.store()._array.slice();

                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.processListGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.selectedProcess = e.selectedRowsData[0];
                self.domain.selectedProcessIndex = self.domain.processListGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getProcessData(self.domain.selectedProcess, true);
                } else {
                    self.domain.selectedProcessIndex = self.domain.processListGridData.indexOf(e.data);
                    self.domain.selectedProcess = e.data;
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.processListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.processListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    clearGridSelection() {
        this.domain.selectedProcessIndex = -1;
        this.domain.selectedProcess = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.selectedProcessIndex = this.domain.processListGridData.indexOf(this.domain.selectedProcess);
        if (this.domain.selectedProcessIndex == -1) {
            if (this.domain.processListGridData.length > 0) {
                this.domain.selectedProcessIndex = 0;
                this.domain.selectedProcess = this.domain.processListGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }
}

export default processToDefectRelationListController;