// LINT_TAG CE9A86F2D792469EA1704F87AE73D15FDAF88B57348EBF6FAA1C6623928E6F72
'use strict';
import $log from 'hlog';
import dmDepartmentToApprovalRelationController from '../dmDepartmentToApprovalRelation.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
} from '../../../grid/grid.controller';

class dmDepartmentToApprovalRelationListController extends dmDepartmentToApprovalRelationController {
    constructor(dmDepartmentToApprovalRelationListService, dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('dmDepartmentToApprovalRelationList', dmDepartmentToApprovalRelationService, dataService, $state, dmDepartmentToApprovalRelationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmDepartmentToApprovalRelationListService = dmDepartmentToApprovalRelationListService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.gridContainer = this.enums.DM_DEPT_TO_APPROVAL_GRP_LIST_GRID_CONTAINER;
        this.genericName = this.enums.DM_DEPT_TO_APPROVAL_GRP_LIST_GENERIC_NAME;

        let self = this;

        this.gridListData = [];

        $scope.$on('DM_DEPARTMENT_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.gridListData = this.domain.originalGridData;
        } else {
            this.gridListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridListData.slice(),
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
        gridConfig.columns = self.dmDepartmentToApprovalRelationListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.gridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.rowData = e.component.getSelectedRowsData(0)[0];
                    if (self.rowData) {
                        this.domain.currentSelectedRecord = self.rowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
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
        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.dmdepartmenttoapprovalrelation.dmdepartmenttoapprovalrelationformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default dmDepartmentToApprovalRelationListController;
