// LINT_TAG D1B6A4D55936ABA175F9982C224ABFD074DD1A05C7CF8A800C98659538C67729
'use strict';
import $log from 'hlog';
import CARiskAssessmentLevelController from '../caRiskAssessmentLevel.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../../../../grid/grid.controller';

class CARiskAssessmentLevelListController extends CARiskAssessmentLevelController {
    constructor(caRiskAssessmentLevelListService, dataService, $state, cariskassessmentleveldomain, $stateParams, $q, $scope, $location, $timeout, cariskassessmentlevelservice) {
        super('riskAssessmentLevelList', dataService, cariskassessmentleveldomain, caRiskAssessmentLevelListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.caRiskAssessmentLevelListService = caRiskAssessmentLevelListService;
        this.caRiskAssessmentLevelService = cariskassessmentlevelservice;
        this.domain = cariskassessmentleveldomain;
        this.caRiskAssessmentLevelListGridContainer = this.enums.APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.caRiskAssessmentLevelListGenericName = this.enums.APPROVAL_GROUP_LIST_GENERIC_NAME;
        this.caRiskAssessmentLevelListGridCanEdit = false;
        this.caRiskAssessmentLevelGridData = [];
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
            "store":    this.domain.caRiskAssessmentLevelGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.caRiskAssessmentLevelGridData) {
            this.caRiskAssessmentLevelGridData = this.domain.caRiskAssessmentLevelGridData;
        } else {
            this.caRiskAssessmentLevelGridData = [];
        }
        this.caRiskAssessmentLevelListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.caRiskAssessmentLevelListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.caRiskAssessmentLevelListGridContainer);

            if (this.domain.caRiskAssessmentLevelGridData.length > 0) {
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
            if (gridDoubleClick(e)) {
                this.$state.go("app.cariskassessmentlevel.cariskassessmentlevelformview");
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.caRiskAssessmentLevelListGridContainer, self.caRiskAssessmentLevelListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.caRiskAssessmentLevelListGridContainer, self.caRiskAssessmentLevelListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.caRiskAssessmentLevelListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}

export default CARiskAssessmentLevelListController;
