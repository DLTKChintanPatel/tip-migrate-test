// LINT_TAG 1A67F175AEE0BC0E37406177D4FACD82B29B0CAEEDB9CB75890E8040C61D49E6
'use strict';
import $log from 'hlog';
import TmJobToSkillController from '../tmJobToSkill.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../../../grid/grid.controller';

class TmJobToSkillListController extends TmJobToSkillController {
    constructor(tmJobToSkillListService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $location, $timeout, tmJobToSkillService, messageDialogBoxService) {
        super("tmJobToSkillList", tmJobToSkillService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmJobToSkillListService = tmJobToSkillListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmJobToSkillService = tmJobToSkillService;

        this.tmJobToSkillGridContainer = this.enums.TM_JOB_TO_SKILL_LIST_GRID_CONTAINER;
        this.tmJobToSkillGenericName = this.enums.TM_JOB_TO_SKILL_LIST_GENERIC_NAME;

        let self = this;

        this.tmJobToSkillListData = [];

        $scope.$on('TM_JOB_TO_SKILL_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.tmJobToSkillListData = this.domain.originalGridData;
        } else {
            this.tmJobToSkillListData = [];
        }
        this.domain.currentTmJobToSkillGridResults = this.tmJobToSkillListData;
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.tmJobToSkillListData,
            "paginate": false
        });
        this.tmJobToSkillGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tmJobToSkillGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.tmJobToSkillListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.tmJobToSkillGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.tmJobToSkillRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.tmJobToSkillRowData) {
                        this.domain.currentSelectedRecord = self.tmJobToSkillRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTmJobToSkillGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentTmJobToSkillGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.tmJobToSkillGridContainer, self.tmJobToSkillGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.tmJobToSkillGridContainer, self.tmJobToSkillGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.trainingmanagement.tmjobtoskill.tmjobtoskillrelation');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentTmJobToSkillGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default TmJobToSkillListController;
