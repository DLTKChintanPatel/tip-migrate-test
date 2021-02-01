// LINT_TAG 3D8F8E19CC1D7019864BD6345316AAF8594CE0546DB102254584BD8D1758C1E8
'use strict';
import $log from 'hlog';
import ApprovalGroupController from './../approvalGroup.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class ApprovalGroupListController extends ApprovalGroupController {
    constructor(approvalGroupListService, dataService, $state, approvalgroupdomain, $stateParams, $q, $scope, $location, $timeout, approvalgroupservice) {
        super('approvalGroupList', dataService, approvalgroupdomain, approvalGroupListService, $state, $stateParams, $q, $scope, $timeout, $location);
        super.activate();
        this.parentScope = $scope.$parent.$parent.vm;
        this.approvalGroupListService = approvalGroupListService;
        this.approvalGroupService = approvalgroupservice;
        this.domain = approvalgroupdomain;
        this.approvalGroupListGridContainer = this.enums.APPROVAL_GROUP_LIST_GRID_CONTAINER;
        this.approvalGroupListGenericName = this.enums.APPROVAL_GROUP_LIST_GENERIC_NAME;
        this.approvalGroupListGridCanEdit = false;
        this.approvalGroupGridData = [];
        this.warningMessage = "";
        this.domain.createNewDisable = false;
        this.domain.deleteDisable = true;
        this.domain.saveDataDisable = true;
        this.loadData();
        let self1 = this;
        $scope.$on('LANGUAGE_READY', function ( event ) {
            self1.vari = self.dataService.returnLanguage();
            self1.approvalGroupListGridConfig = self1.listGetGridConfig(self1);
        });
        $scope.$on('RECORD_CHANGED', function( event ) {
            self1.changeSelectedRow();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.approvalGroupGridData,
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.approvalGroupGridData) {
            this.approvalGroupGridData = this.domain.approvalGroupGridData;
        } else {
            this.approvalGroupGridData = [];
        }
        this.approvalGroupListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.approvalGroupListService.getListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.approvalGroupListGridContainer);

            if (this.domain.approvalGroupGridData.length > 0) {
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
                } else if (keys.length < 1 && lastSelectedRow ) {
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
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
                if (gridDoubleClick(e)) {
                    this.$state.go("app.approvalgroup.approvalgroupformview.amloginidrelation");
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.approvalGroupListGridContainer, self.approvalGroupListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.approvalGroupListGridContainer, self.approvalGroupListGenericName, self.gridConfigList, self.vari[0]);
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.approvalGroupListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.domain.deleteDisable = (this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit);
    }
}

export default ApprovalGroupListController;
