// LINT_TAG C02C44BBEC05DE6EF64AB41D573A5156069461D6A200B58B602A3FEE221F50A
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';
import lodash from 'lodash';
import { openSecurityGroupFindForm } from './../../../common/securityGroupFindForm/securityGroupFindForm.controller';

class securityGroupListController extends LoginIdController {
    constructor(loginIdSecurityGroupListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('loginidsecuritygrouplist', dataService, loginIdDomain, loginIdSecurityGroupListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.securityGroupListService = loginIdSecurityGroupListService;
        this.domain = loginIdDomain;
        this.securityGroupListGridContainer = this.enums.LOGIN_ID_SECURITY_GROUP_LIST_GRID_CONTAINER;
        this.securityGroupListGenericName = this.enums.LOGIN_ID_SECURITY_GROUP_LIST_GENERIC_NAME;
        this.auditTrailGridContainer = this.enums.SECURITY_GROUP_AUDIT_TRAIL_GRID_CONTAINER;
        this.auditTrailGenericName = this.enums.SECURITY_GROUP_AUDIT_TRAIL_GENERIC_NAME;
        this.securityGroupListGridCanEdit = true;
        this.unChangedSecurityGroupList = [];
        this.deletedSecurityGroups = [];
        this.securityGroupGridData = [];
        this.isLoading = true;
        this.setMenuItemAccess("ACtsSecurityGroups319");
        let self = this;
        self.securityGroupListGridCanEdit = !(self.domain.isScreenReadOnly);
        this.loadData();

        $scope.$on('tip:logout', () => {
            $log.info("securityGroupList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LOGIN_ID_RECORD_CHANGED', function () {
            self.loadData();
        });

        $scope.$on('LOGIN_ID_SAVE_CHANGES', function () {
            self.saveSecurityGroupList();
        });

        $scope.$on('CANCEL_EDIT_MODE', function () {
            self.cancelChanges();
        });

        $scope.$on('REFRESH_SECURITY_GROUP_DATA', () => {
            this.unChangedSecurityGroupList = [];
            this.deletedSecurityGroups = [];
            this.domain.securityGroupGridData = [];
            this.loadData();
        });

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.securityGroupGridData ? this.domain.securityGroupGridData.slice() : [],
            "paginate": false
        });
    }

    cancelChanges() {
        this.deletedSecurityGroups = [];
        this.domain.securityGroupGridData = lodash.cloneDeep(this.unChangedSecurityGroupList);
    }

    loadData() {
        if (this.domain.isCreatingNew) {
            this.domain.securityGroupGridData = this.domain.securityGroupGridData || [];
        } else {
            if (this.domain &&
                this.domain.currentSelectedLoginIdRecord &&
                this.domain.currentSelectedLoginIdRecord.loginid) {
                let params = {
                    "loginId": this.domain.currentSelectedLoginIdRecord.loginid
                };
                this.securityGroupListService.getSecurityGroupListData(params).then(data => {
                    if (data.securityGroupList) {
                        data.securityGroupList = data.securityGroupList.map(row => {
                            row.securityDesc = this.vari[0][row.securityDesc] ? this.vari[0][row.securityDesc] : row.securityDesc;
                            row.allowMaintainPublicGrids = (row.allowMaintainPublicGrids == 'T') ? true : false;
                            // if (row.dateModified) {
                            //     row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                            // }
                            return row;
                        });
                        this.domain.securityGroupGridData = data.securityGroupList;
                        this.unChangedSecurityGroupList = lodash.cloneDeep(this.domain.securityGroupGridData);
                        this.mapSource = new DevExpress.data.DataSource({
                            "store":    this.domain.securityGroupGridData.slice(),
                            "paginate": false
                        });
                    } else {
                        this.domain.securityGroupGridData = [];
                    }
                });
            } else {
                this.domain.securityGroupGridData = [];
            }
        }

        if (!this.securityGroupListGridConfig) {
            this.securityGroupListGridConfig = this.listGetGridConfig(this);
        }
    }

    saveSecurityGroupList() {
        let params = {
            "deletedSecurityGroups":  this.deletedSecurityGroups,
            "insertedSecurityGroups": [],
            "updatedSecurityGroups":  []
        };
        let processedSecurityGroups = lodash.cloneDeep(this.domain.securityGroupGridData);
        let unchangedSecGroupById = {};

        for (let group of this.unChangedSecurityGroupList) {
            unchangedSecGroupById[group.acIdSecgrpRelPk] = lodash.cloneDeep(group);
        }

        for (let group of processedSecurityGroups) {
            if (group.acIdSecgrpRelPk && ((group.allowMaintainPublicGrids != unchangedSecGroupById[group.acIdSecgrpRelPk].allowMaintainPublicGrids)
                                          || (group.primarySecGroup != unchangedSecGroupById[group.acIdSecgrpRelPk].primarySecGroup))) {
                group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
                group.dateModified = this.frmtDateDetailedToDate(group.dateModified, true);
                params.updatedSecurityGroups.push(group);
            } else if (!group.acIdSecgrpRelPk) {
                group.loginid = this.domain.currentSelectedLoginIdRecord.loginid;
                group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
                params.insertedSecurityGroups.push(group);
            }
        }

        this.securityGroupListService.saveLoginIdSecurityGroupList(params).then(data=>{
            let message = data.message;
            if (message) {
                message = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.isEditMode = false;
                this.deletedSecurityGroups = [];

                // Since security group find form does not exist yet,
                //we load the grid to obtain the security group description for the inserted security group relation
                this.loadData();
            }
        });
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.securityGroupListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        if (this.securityGroupListGridCanEdit) {
            gridConfig.editing = {
                "mode": 'cell',
            };
        }
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.securityGroupListGridContainer);

            if (this.domain.securityGroupGridData && this.domain.securityGroupGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.currentSelectedSecurityGroupRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.securityGroupRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.securityGroupRowData) {
                        this.currentSelectedSecurityGroupRecord = self.securityGroupRowData;
                        this.currentRecordIndex = self.domain.securityGroupGridData.indexOf(self.currentSelectedSecurityGroupRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.currentSecurityGroupListResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.currentSecurityGroupListResults = items;
                            if (!self.firstLoad) {
                                self.currentRecordIndex = 0;
                                self.setRecord((self.currentSecurityGroupListResults[self.currentRecordIndex]));
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.securityGroupListGridContainer, self.securityGroupListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.securityGroupListGridContainer, self.securityGroupListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach(function (column) {
                column.allowEditing = false;
                if (column.dataField === 'allowMaintainPublicGrids' || column.dataField == 'primarySecGroup') {
                    column.allowEditing = true;
                }
            });
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType == 'data') {
                this.currentSelectedSecurityGroupRecord = e.data;
                this.currentRecordIndex = this.domain.securityGroupGridData.indexOf(e.data);
            }
        };

        gridConfig.onEditingStart = (e) => {
            if (e.column.dataField == 'primarySecGroup' && e.data.primarySecGroup == 'T') {
                e.cancel = true;
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = function (args) {
                    if (e.dataField == "primarySecGroup") {
                        $log.info('onValueChanged', args);
                        for (let row of self.domain.securityGroupGridData) {
                            row.primarySecGroup = 'F';
                        }
                        e.row.data.primarySecGroup = 'T';
                        self.domain.isEditMode = true;
                    } else if (e.dataField == 'allowMaintainPublicGrids') {
                        e.row.data.allowMaintainPublicGrids = args.value;
                        self.domain.isEditMode = true;
                    }
                };
            }
        };

        gridConfig.onRowUpdated = (row) => {
            self.domain.isEditMode = true;
        };

        return gridConfig;
    }

    createNewSecurityGroup() {
        angular.element('#securityGroupQuery').modal('show');
        openSecurityGroupFindForm(this);
    }

    securityGroupFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            const isDuplicate = this.domain.securityGroupGridData.some(item => item.securityGroup === selectedRows[0].securityGroup &&
                    item.businessUnit === selectedRows[0].businessUnit);

            if (isDuplicate) {
                let message = 'DUPLICATE_SECURITY_GROUP_EXISTS';
                message = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const deletedIndex = this.deletedSecurityGroups.findIndex(group => group.securityGroup === selectedRows[0].securityGroup);
                if (deletedIndex !== -1) {
                    this.domain.securityGroupGridData.push({
                        ...this.deletedSecurityGroups[deletedIndex],
                        "allowMaintainPublicGrids": this.deletedSecurityGroups[deletedIndex].allowMaintainPublicGrids === 'T'
                    });
                    this.deletedSecurityGroups.splice(deletedIndex, 1);
                } else {
                    let securityGroup = {};
                    securityGroup.securityGroup = selectedRows[0].securityGroup;
                    securityGroup.allowMaintainPublicGrids = false;
                    securityGroup.businessUnit = selectedRows[0].businessUnit;
                    securityGroup.securityDesc = this.vari[0][selectedRows[0].securityDesc] ? this.vari[0][selectedRows[0].securityDesc] : selectedRows[0].securityDesc;
                    securityGroup.primarySecGroup = this.domain.securityGroupGridData.length == 0 ? 'T' : 'F';
                    this.domain.securityGroupGridData.push(securityGroup);
                    this.domain.isEditMode = true;
                }
            }
        }
        angular.element('#securityGroupQuery').modal('hide');
    }

    deleteSecurityGroup() {
        if (this.domain.securityGroupGridData.length == 0 || (!this.domain.securityGroupGridData[this.currentRecordIndex])) {
            return;
        }
        const deletedSecGroup = this.domain.securityGroupGridData.splice(this.currentRecordIndex, 1);
        const group = deletedSecGroup.pop();
        if (group.acIdSecgrpRelPk) {
            group.dateModified = this.frmtDateDetailedToDate(group.dateModified, true);
            group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
            this.deletedSecurityGroups.push(group);
        }
        this.currentRecordIndex = 0;
        this.domain.isEditMode = true;
    }

    openAllBusinessUnits() {
        this.allBusinessUnitsGridConfig = this.getGridConfigForAllBusinessUnits();
        let params = {
            "loginid": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData = [];
        this.securityGroupListService.getAllBusinessUnitsData(params).then(data => {
            let message = data.message;
            if (message) {
                message = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.allBusinessUnitsData) {
                    this.allBusinessUnitsData = data.allBusinessUnitsData.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc] ? this.vari[0][row.securityDesc] : row.securityDesc;
                        return row;
                    });
                } else {
                    this.allBusinessUnitsData = [];
                }
            }
        });
        angular.element("#customElementAllBusinessUnits").modal('show');
    }

    getGridConfigForAllBusinessUnits() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.securityGroupListService.getAllBusinessUnitsGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.columnChooser = {
            "visible": false,
            "enabled": false,
        };
        return gridConfig;
    }

    openAuditTrails() {
        this.auditTrailGridConfig = this.getGridConfigForAuditTrail();
        let params = {
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.auditTrailData = [];
        this.securityGroupListService.getAuditTrailData(params).then(data => {
            let message = data.message;
            if (message) {
                message = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.auditTrail) {
                    data.auditTrail = data.auditTrail.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc];
                        row.managePublicGridSettings = (row.managePublicGridSettings == 'T') ? true : false;
                        // row.dateRevised = this.dateToFrmtDateDetailed(row.dateRevised);
                        return row;
                    });
                    this.auditTrailData = data.auditTrail;
                } else {
                    this.auditTrailData = [];
                }
                angular.element("#customElementAuditTrail").modal('show');
            }
        });
    }

    getGridConfigForAuditTrail() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.securityGroupListService.getAuditTrailGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.auditTrailGridContainer, self.auditTrailGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.auditTrailGridContainer, self.auditTrailGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    setRecord(record) {
        this.currentSelectedSecurityGroupRecord = record;
        this.changeSelectedRow();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.securityGroupListGridContainer);
        dataGrid.selectRows(this.currentSelectedSecurityGroupRecord, false);
    }
}

export default securityGroupListController;
