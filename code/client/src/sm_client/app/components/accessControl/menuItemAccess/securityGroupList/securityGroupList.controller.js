// LINT_TAG 587C5B7494EFBA47072290D71A3118F1FD071B541CFE01F61E7A09E5CB302195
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
    constructor(dataService, menuItemAccessDomain, securityGroupListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('securityGroupList', dataService, menuItemAccessDomain, securityGroupListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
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

        $scope.$on( 'tip:logout', () => {
            $log.info(" tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    loadData() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.securityGroupListService.getSecurityGroupList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.securityGroupList) {
                    this.domain.securityGroupGridData = data.securityGroupList.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc] ? this.vari[0][row.securityDesc] : row.securityDesc;
                        return row;
                    });
                    this.securityGroupGridData = this.domain.securityGroupGridData;
                    this.mapSource = new DevExpress.data.DataSource({
                        "store":    this.domain.securityGroupGridData.slice(),
                        "paginate": false,
                        "pageSize": 8
                    });
                } else {
                    this.domain.securityGroupGridData = [];
                }
                this.domain.firstLoad = true;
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
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.securityGroupListGridContainer);

            if (this.domain.securityGroupGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedSecurityGroupRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.securityGroupRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.securityGroupRowData) {
                        this.domain.currentSelectedSecurityGroupRecord = self.securityGroupRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }
                if (self.mapSource) {
                    self.mapSource.filter(filter ? filter : null);
                    self.mapSource.sort(sortOptions ? sortOptions : null);

                    self.domain.currentSecurityGroupGridResults = self.mapSource.store()._array;

                    if (filter || sortOptions) {
                        self.mapSource.load()
                            .done(function (items) {
                                $log.info('My filtered datasource', items);
                                self.domain.currentSecurityGroupGridResults = items;
                                if (!items) {
                                    return;
                                }
                                if (!self.domain.firstLoad) {
                                    self.domain.currentRecordIndex = items.indexOf(self.domain.currentSelectedSecurityGroupRecord);
                                    if (self.domain.currentRecordIndex == -1) {
                                        self.domain.currentRecordIndex = 0;
                                    }
                                    self.setRecord((self.domain.currentSecurityGroupGridResults[self.domain.currentRecordIndex]));
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.firstLoad = false;
                                }
                            });
                    }
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            this.rowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedSecurityGroupRecord = e.data;
            this.domain.currentRecordIndex = this.domain.currentSecurityGroupGridResults.indexOf(e.data);
            this.securityGroupListScope.$emit("SEC_GROUP_CHANGED");
            console.log(this.domain);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.securityGroupListGridContainer, self.securityGroupListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.securityGroupListGridContainer, self.securityGroupListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.securityGroupListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSecurityGroupRecord, false);
        //this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
    }

    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    openCopyWizard() {
        angular.element('#copyWizard').modal('show');
    }

    copyWizardCheck() {
        if (this.copySource == this.copyTarget) {
            this.messageDialogBoxService.show("COPY_WIZARD_VALIDATION_ERROR", this.enums.MESSAGE_DIALOG_BOX.OK);
            this.copyTarget = null;
        }
    }

    confirmCopyWizard() {
        if (this.copySource && this.copyTarget && this.copySource != this.copyTarget) {
            this.messageDialogBoxService.show("COPY_WIZARD_CONFIRM", this.enums.MESSAGE_DIALOG_BOX.OKCANCEL).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    this.runCopyWizard();
                }
                angular.element('#copyWizard').modal('hide');
            });
        } else {
            // should never get here
            this.messageDialogBoxService.show("COPY_WIZARD_VALIDATION_ERROR", this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    runCopyWizard() {
        $log.info("runCopyWizard: ", this.copySource, this.copyTarget);
        let params = {
            "sourceGroup":   this.copySource.securityGroup,
            "targetGroup":   this.copyTarget.securityGroup,
            "sourceBusUnit": this.copySource.businessUnit,
            "targetBusUnit": this.copyTarget.businessUnit
        };
        let self = this;
        this.securityGroupListService.copyMenuItemAccess(params).then(data => {
            $log.info("copyMenuItemAccess data: ", data);
            if (data.message && data.messageType == "ERROR") {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message && data.messageType == "INFO") {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
                if (!data.success) {
                    self.messageDialogBoxService.show("COPY_WIZARD_FAILURE", self.enums.MESSAGE_DIALOG_BOX.OK);
                }
            }
        });
    }

    rowScroll(e) {
        var scrollable = e.component.getView('rowsView')._scrollable;
        var selectedRowElements = e.component.element().find('tr.dx-selection');
        scrollable.scrollToElement(selectedRowElements);
    }
}

export default SecurityGroupListController;
