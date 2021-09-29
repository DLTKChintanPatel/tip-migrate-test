// LINT_TAG 2BC9916BD4B39543B9D5F91EC5FF5947CD120657F8543DD369BC408661C654EC
'use strict';
import $log from 'hlog';
import dmTaskPlanTemplateController from '../dmTaskPlanTemplate.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
} from '../../../grid/grid.controller';

class dmTaskPlanTemplateListController extends dmTaskPlanTemplateController {
    constructor(dmTaskPlanTemplateListService, dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmTaskPlanTemplateList', dmTaskPlanTemplateService, dataService, $state, dmTaskPlanTemplateDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmTaskPlanTemplateListService = dmTaskPlanTemplateListService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.gridContainer = this.enums.DM_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER;
        this.genericName = this.enums.DM_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME;

        let self = this;

        this.gridData = [];

        $scope.$on('DM_TASK_TEMPLATE_UPPER_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_DM_TASK_TEMPLATE_UPPER_RECORD', function (event, arg) {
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
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        let columns = self.dmTaskPlanTemplateListService.getListGridColumns(this.vari[0]);
        columns = self.filterGridColumns(columns);
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled":                 true,
            "allowExportSelectedData": true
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
            let dataGrid = getGridInstance(self.gridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.dmTemplateRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.dmTemplateRowData) {
                        this.domain.currentSelectedRecord = self.dmTemplateRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentUpperGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentUpperGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentUpperGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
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
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.dmtaskplantemplate.dmtaskplantemplateresult');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    filterGridColumns(columns) {
        let activeModuleColumn = '';
        let moduleColumns = [
            'appliesToDM',
            'appliesToAPQ',
            'appliesToCM',
        ];

        if (this.domain.fromModule == "DM") {
            activeModuleColumn = 'appliesToDM';
        } else if (this.domain.fromModule == "APQ") {
            activeModuleColumn = 'appliesToAPQ';
        } else if (this.domain.fromModule == "CM") {
            activeModuleColumn = 'appliesToCM';
        }

        moduleColumns.forEach(column => {
            if (column == activeModuleColumn) {
                return;
            }
            let index = columns.findIndex(item => item.dataField == column);
            if (index > -1) {
                columns.splice(index, 1);
            }
        });

        return columns;
    }
}

export default dmTaskPlanTemplateListController;
