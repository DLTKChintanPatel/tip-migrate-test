// LINT_TAG 5E3C90E0038C0EA9DFB51CD3F3D720D70E5FD7F652AE7752A3871F760183BE88
'use strict';
import $log from 'hlog';
import MenuItemAccessController from '../menuItemAccess.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class SecurityGroupListController extends MenuItemAccessController {
    constructor(dataService, menuItemAccessDomain, securityGroupListService, $state, $stateParams, $q, $scope, $timeout) {
        super('securityGroupList', dataService, menuItemAccessDomain, securityGroupListService, $state, $stateParams, $q, $scope, $timeout);
        super.activate();
        this.dataService = dataService;
        this.securityGroupListScope = $scope;
        this.domain = menuItemAccessDomain;
        this.securityGroupListService = securityGroupListService;
        this.domain.saveDataDisable = true;
        this.domain.createNewDisable = true;
        this.domain.deleteDisable = true;
        this.domain.isCopyHeaderDisable = true;
        this.domain.reactivateDisable = true;
        this.domain.auditTrailDisable = true;
        this.securityGroupListGridContainer = this.enums.SECURITY_GROUP_LIST_GRID_CONTAINER;
        this.securityGroupListGridCanEdit = false;
        this.securityGroupListGenericName = this.enums.SECURITY_GROUP_LIST_GENERIC_NAME;
        this.loadData();
        this.domain.isCreatingNewSecurityGroup = false;
        let self = this;
        $scope.$on('SECURITY_GROUP_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    loadData(){
        let params = {
            businessUnit: this.userData.businessUnit
        };
        this.securityGroupListService.getSecurityGroupList(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                // angular.element("#specificInstructionQueryWarningModal").modal("show");
            } else {
                if (data.securityGroupList) {
                    this.domain.securityGroupGridData = data.securityGroupList;
                    this.securityGroupGridData = this.domain.securityGroupGridData;
                    this.mapSource = new DevExpress.data.DataSource({
                        store: this.domain.securityGroupGridData.slice(),
                        paginate: false
                    });
                } else {
                    this.domain.specificInstructionGridData = [];
                }
                this.domain.firstLoad = true;
                // if (this.domain.securityGroupGridData.length == 1) {
                //     this.domain.currentSelectedSpecificInstructionRecord = this.domain.securityGroupGridData[0];
                //     this.$state.go("app.codemaintenance.specificinstruction.specificinstructiondetails");
                // } else {
                //     this.domain.currentSelectedSpecificInstructionRecord = {};
                //     this.$state.go("app.codemaintenance.specificinstruction.specificinstructionlist");
                // }
            }
        });
        this.securityGroupListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.securityGroupListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.securityGroupListGridContainer);

            if (this.domain.securityGroupGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedSecurityGroupRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.securityGroupRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.securityGroupRowData) {
                        this.domain.currentSelectedSecurityGroupRecord = self.securityGroupRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentSecurityGroupGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentSecurityGroupGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord((self.domain.currentSecurityGroupGridResults[self.domain.currentRecordIndex]));
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);

        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedSecurityGroupRecord = e.data
            this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.indexOf(e.data);
            console.log(this.domain);
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.securityGroupListGridContainer, self.securityGroupListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.securityGroupListGridContainer, self.securityGroupListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.securityGroupListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSecurityGroupRecord, false);
    }
}

export default SecurityGroupListController;
