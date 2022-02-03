// LINT_TAG F0C6F3D0947922197E4F24BB990AAADD338FE9A8559639370F57F584892A9420
'use strict';
import $log from 'hlog';
import BusinessUnitSetupController from '../businessUnitSetup.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

import TreeListController, { getTreeListInstance } from '../../../treeList/treeList.controller';

class BusinessUnitListController extends BusinessUnitSetupController {
    constructor(dataService, businessUnitSetupDomain, businessUnitListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('businessUnitList', dataService, businessUnitSetupDomain, businessUnitListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        super.activate();
        this.dataService = dataService;
        this.$state = $state;
        this.businessUnitListScope = $scope;
        this.domain = businessUnitSetupDomain;
        this.businessUnitListService = businessUnitListService;
        this.buListTreeViewContainer = this.enums.BUSINESS_UNIT_LIST_GRID_CONTAINER;
        if ($stateParams && $stateParams.accessType && this.domain) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.businessUnitListTreeView = [];
        this.lastRowCLickedId = null;
        this.loadData();
        $scope.$on('RECORD_CHANGED', () => {
            this.changeSelectedRow();
        });
    }

    loadData() {
        if (!this.$state.previousState.name.includes("app.accesscontrol.businessunitsetup") || !this.domain.businessUnitList || this.domain.businessUnitList.length == 0 ) {
            this.domain.showBuHistory = false;
            this.businessUnitListService.getAllBusinessUnitList().then(data => {
                $log.info("getAllBusinessUnitList result: ", data);
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#buSetupListWarningModal').modal('show');
                } else {
                    if (data.businessUnitList) {
                        this.domain.businessUnitList = data.businessUnitList;
                        for (let bu of data.businessUnitList) {
                            if (!bu.escLevelLimit) {
                                bu.escLevelLimit = 0;
                            }
                        }
                        this.businessUnitListTreeView =  data.businessUnitList;
                        this.domain.createNavigateList(this, data.businessUnitList);
                    } else {
                        this.domain.businessUnitList = [];
                        this.businessUnitListTreeView = [];
                        this.domain.navigateList = [];
                    }
                }
            });
        } else {
            this.businessUnitListTreeView =  this.domain.businessUnitList;
            this.domain.createNavigateList(this, this.domain.businessUnitList);
            this.domain.updateNavigateListRecord(this.domain.currentBuRecord);
        }
        this.buListTreeOptions = this.getTreeListGridConfig();
    }

    getTreeListGridConfig() {
        let gridConfig = new TreeListController().getGridDefaultConfig();
        var self = this;
        gridConfig['paging'] = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig['columns'] = this.businessUnitListService.getBusinessUnitListColumns(this.vari[0]);
        gridConfig['height'] = 550;
        gridConfig['allowColumnReordering'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        if (this.domain.showBuHistory) {
            gridConfig['keyExpr'] = "businessUnitRev";
        } else {
            gridConfig['keyExpr'] = "businessUnit";
        }

        gridConfig['parentIdExpr'] = "parentId";
        gridConfig['showRowLines'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.setCurrentRecord(e.selectedRowsData[0]);
            self.domain.currentRecordIndex = self.getRowIndex(e.currentSelectedRowKeys[0], self);
            if (self.domain.showBuHistory) {
                self.domain.currentGridPointer = self.domain.currentRecordIndex;
            } else if (self.domain.isARootBU(self.domain.currentBuRecord)) {
                self.domain.updateNavigateListRecord(self.domain.currentBuRecord);
            } else {
                self.domain.updateNavigateListRecord(self.domain.getParentRecord(self.domain.currentBuRecord));
            }
            let scrollToRow = self.domain.currentGridPointer ;
            let gridInstance = getTreeListInstance(self.buListTreeViewContainer);
            var pageSize = gridInstance.pageSize();
            var pageIndex = Math.floor(scrollToRow / pageSize);
            if (pageIndex !== gridInstance.pageIndex()) {
                gridInstance.pageIndex(pageIndex);
            }
        };

        let superGridConfig = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e, self);
            superGridConfig(e);
            if (self.domain.showBuHistory) {
                if (self.domain.currentBuRecord && self.domain.currentBuRecord.businessUnit) {
                    e.component.selectRows([ self.domain.currentBuRecord.businessUnitRev ], false);
                } else {
                    e.component.selectRows([ self.domain.currentBuMaxRev ], false);
                }
            } else if (self.domain.currentBuRecord && self.domain.currentBuRecord.businessUnit) {
                e.component.selectRows([ self.domain.currentBuRecord.businessUnit ], false);
                self.domain.updateNavigateListRecord(self.domain.currentBuRecord);
            } else {
                e.component.selectRows([ self.userData.businessUnit ], false);
                self.domain.updateNavigateListRecord({ 'businessUnit': self.userData.businessUnit });
            }
        };

        gridConfig['onRowClick'] = (e) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (this.lastRowCLickedId == e.rowIndex) {
                    this.$state.go("app.accesscontrol.businessunitsetup.businessunitactivation");
                } else {
                    this.lastRowCLickedId = e.rowIndex;
                }
            }
        };

        return gridConfig;
    }

    getRowIndex(key, self) {
        for (let i = 0;i < self.domain.businessUnitList.length;i++) {
            if (self.compareBuRecord(self, self.domain.businessUnitList[i], key)) {
                return i;
            }
        }
        return 0;
    }

    compareBuRecord(self, recordFromList, keyOfSelectedRecord) {
        return self.domain.showBuHistory ?
            (recordFromList.businessUnitRev == keyOfSelectedRecord) :
            (recordFromList.businessUnit == keyOfSelectedRecord);
    }

    changeSelectedRow() {
        let dataGrid = getTreeListInstance(this.buListTreeViewContainer);
        if (this.domain.showBuHistory) {
            dataGrid.selectRows([ this.domain.currentBuRecord.businessUnitRev ], false);
        } else {
            dataGrid.selectRows([ this.domain.currentBuRecord.businessUnit ], false);
        }
    }
}

export default BusinessUnitListController;
