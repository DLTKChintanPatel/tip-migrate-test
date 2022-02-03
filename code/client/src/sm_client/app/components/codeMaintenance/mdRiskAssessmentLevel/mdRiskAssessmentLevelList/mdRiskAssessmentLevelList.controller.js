// LINT_TAG 569F89F6DA74112729616C876854B6E30B573E86337649C4C919E39F1C8B1BCC
'use strict';
import $log from 'hlog';
import MDRiskAssessmentLevelController from '../mdRiskAssessmentLevel.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../grid/grid.controller';

class MDRiskAssessmentLevelListController extends MDRiskAssessmentLevelController {
    constructor(mdRiskAssessmentLevelListService, dataService, $state, mdriskassessmentleveldomain, $stateParams, $q, $scope, $location, $timeout, mdriskassessmentlevelservice) {
        super('riskAssessmentLevelList', dataService, mdriskassessmentleveldomain, mdRiskAssessmentLevelListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.mdRiskAssessmentLevelListService = mdRiskAssessmentLevelListService;
        this.mdRiskAssessmentLevelService = mdriskassessmentlevelservice;
        this.domain = mdriskassessmentleveldomain;
        this.mdRiskAssessmentLevelListGridContainer = this.enums.APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.mdRiskAssessmentLevelListGenericName = this.enums.APPROVAL_GROUP_LIST_GENERIC_NAME;
        this.mdRiskAssessmentLevelListGridCanEdit = false;
        this.mdRiskAssessmentLevelGridData = [];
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
            self1.riskAssessmentLevelListGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ) {
            self1.changeSelectedRow();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.mdRiskAssessmentLevelGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.mdRiskAssessmentLevelGridData && this.domain.mdRiskAssessmentLevelGridData.length > 0) {
            this.mdRiskAssessmentLevelGridData = this.domain.mdRiskAssessmentLevelGridData;
        } else {
            this.mdRiskAssessmentLevelGridData = [];
            this.domain.originalGridData = [];
        }
        this.mdRiskAssessmentLevelListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.mdRiskAssessmentLevelListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.mdRiskAssessmentLevelListGridContainer);

            if (this.domain.mdRiskAssessmentLevelGridData.length > 0) {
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
                    this.$state.go("app.mdriskassessmentlevel.mdriskassessmentlevelformview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.deleteDisable = this.domain.currentSelectedRecord.businessUnit !== this.userData.businessUnit;
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.mdRiskAssessmentLevelListGridContainer, self.mdRiskAssessmentLevelListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.mdRiskAssessmentLevelListGridContainer, self.mdRiskAssessmentLevelListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.mdRiskAssessmentLevelListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}

export default MDRiskAssessmentLevelListController;
