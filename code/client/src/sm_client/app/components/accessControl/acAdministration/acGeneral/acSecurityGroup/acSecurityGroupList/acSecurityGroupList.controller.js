// LINT_TAG 774DC3A980BFD682049775693606B8C9EF3F4CDFD6F3E1C8853BC30BED2FD25E
'use strict';
import $log from 'hlog';
import acSecurityGroupController from '../acSecurityGroup.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from '../../../../../grid/grid.controller';

class acSecurityGroupListController extends acSecurityGroupController {
    constructor(acSecurityGroupListService, dataService, $state, acsecuritygroupdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('acSecurityGroupList', dataService, acsecuritygroupdomain, acSecurityGroupListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = acsecuritygroupdomain;
        this.acSecurityGroupListService = acSecurityGroupListService;
        this.userData = this.dataService.getUser().getUserData();
        let self = this;
        this.securityGroupList = [];
        this.gridSecurityGroupListContainer = this.enums.AC_SECURITY_GROUP_GRID_CONTAINER;
        this.gridSecurityGroupGenericName = this.enums.AC_SECURITY_GROUP_GRID_GENERIC_NAME;
        this.gridSecurityGroupListConfig = this.getGridConfigs(this);
        this.securityGroupList = this.domain.securityGroupList;
        this.activate();
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.securityGroupList,
            "paginate": false
        });
        $scope.$on('RECORD_CHANGED', function( event ) {
            self.changeSelectedRow();
        });
    }

    getGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = self.acSecurityGroupListService.getSecurityGroupListGridColumns(this.vari[0]);
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridSecurityGroupListContainer);

            if (this.domain.securityGroupList.length > 0) {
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
                        this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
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
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go("app.accesscontrol.acsecuritygroup.acsecuritygroupsecurityview");
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.domain.orignalSelectedData = angular.copy(this.domain.currentSelectedRecord);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridSecurityGroupListContainer, self.gridSecurityGroupGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridSecurityGroupListContainer, self.gridSecurityGroupGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridSecurityGroupListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default acSecurityGroupListController;