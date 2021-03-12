// LINT_TAG C04DF8055454C3E04FC3D8F51C08A17679E17ABA87E35EE84BCE3B6026C09DB1
'use strict';
import $log from 'hlog';
import fmeTaskPlanTemplateController from '../fmeTaskPlanTemplate.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
} from '../../../grid/grid.controller';

class fmeTaskPlanTemplateListController extends fmeTaskPlanTemplateController {
    constructor(fmeTaskPlanTemplateListService, fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('fmeTaskPlanTemplateList', fmeTaskPlanTemplateService, dataService, $state, fmeTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.fmeTaskPlanTemplateListService = fmeTaskPlanTemplateListService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.gridContainer = this.enums.FME_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER;
        this.genericName = this.enums.FME_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME;

        let self = this;

        this.gridData = [];
        this.isFilteredOrSorted = false;

        $scope.$on('FME_TASK_TEMPLATE_UPPER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_FME_TASK_TEMPLATE_UPPER_RECORD', function (event, arg) {
            self.gridData = self.domain.originalGridData;
            self.loadData();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.gridData = this.domain.originalGridData;
        } else {
            this.gridData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridData.slice(),
            "paginate": false
        });
        this.gridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        let columns = self.fmeTaskPlanTemplateListService.getListGridColumns(this.vari[0]);
        columns = self.filterGridColumns(columns);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.fmeTemplateRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.fmeTemplateRowData) {
                        this.domain.currentSelectedRecord = self.fmeTemplateRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentUpperGridResults = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentUpperGridResults = items;
                            if (!self.domain.firstLoad) {
                                let oldCurrentRecordIndex = self.domain.currentRecordIndex;
                                let oldCurrentSelectedRecord = self.domain.currentSelectedRecord;
                                self.domain.currentRecordIndex = self.domain.currentUpperGridResults(self.domain.currentSelectedRecord);
                                if (self.domain.currentRecordIndex < 0) {
                                    self.domain.currentRecordIndex = 0;
                                    self.domain.currentSelectedRecord = null;
                                } else {
                                    self.domain.currentSelectedRecord = self.domain.currentUpperGridResults[self.domain.currentRecordIndex];
                                    if (self.domain.currentRecordIndex != oldCurrentRecordIndex
                                            || self.domain.currentSelectedRecord != oldCurrentSelectedRecord) {
                                        self.setRecord(self.domain.currentUpperGridResults[self.domain.currentRecordIndex]);
                                        self.changeSelectedRow();
                                    }
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.fmetaskplantemplate.fmetaskplantemplateresult');
            }
            this.domain.currentSelectedRecord = e.data;
            this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            this.changeSelectedRow();
        };

        return gridConfig;
    }

    filterGridColumns(columns) {
        let index = -1;
        if (this.domain.fromModule == "FME") {
            index = columns.findIndex(item => item.dataField == 'appliesToFME');
        } else {
            index = columns.findIndex(item => item.dataField == 'appliesToFME');
        }

        if (index > -1) {
            columns.splice(index, 1);
        }

        return columns;
    }
}

export default fmeTaskPlanTemplateListController;
