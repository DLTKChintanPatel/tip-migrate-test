// LINT_TAG E80F6DC7D309E45227FD4F12E08EB0501D74188F6FEBC90032F0B7FDEF796141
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

class securityGroupListController extends LoginIdController {
    constructor(loginIdSecurityGroupListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout) {
        super('loginidsecuritygrouplist', dataService, loginIdDomain, loginIdSecurityGroupListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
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
        let self = this;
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
    }

    cancelChanges() {
        this.deletedSecurityGroups = [];
        this.securityGroupGridData = lodash.cloneDeep(this.unChangedSecurityGroupList);
    }

    loadData() {
        let params = {
            loginId: this.domain.currentSelectedLoginIdRecord.loginid,
            businessUnit: this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.securityGroupListService.getSecurityGroupListData(params).then(data => {
            if (data.securityGroupList) {
                data.securityGroupList = data.securityGroupList.map(row => {
                    row.securityDesc = this.vari[0][row.securityDesc];
                    row.allowMaintainPublicGrids = (row.allowMaintainPublicGrids == 'T') ? true : false;
                    if (row.dateModified) {
                        row.dateModified = this.dateToFrmtDateDetailed(row.dateModified);
                    }
                    return row;
                });
                this.securityGroupGridData = data.securityGroupList;
                this.unChangedSecurityGroupList = lodash.cloneDeep(this.securityGroupGridData);
                this.mapSource = new DevExpress.data.DataSource({
                    store: this.securityGroupGridData.slice(),
                    paginate: false
                });
            } else {
                this.securityGroupGridData = [];
            }
        });

        this.securityGroupListGridConfig = this.listGetGridConfig(this);
    }

    validateSaveRequest() {
        let mapSecBU = {};
        for (let group of this.securityGroupGridData) {
            if (mapSecBU[group.securityGroup] && mapSecBU[group.securityGroup][group.businessUnit]) {
                return false;
            }
            mapSecBU[group.securityGroup] = {};
            mapSecBU[group.securityGroup][group.businessUnit] = true;
        }
        return true;
    }

    saveSecurityGroupList(){
        if (!this.validateSaveRequest()){
            let message = 'DUPLICATE_SECURITY_GROUP_EXISTS';
            this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
            angular.element('#warningModal').modal('show');
            return;
        }
        let params ={
            deletedSecurityGroups: this.deletedSecurityGroups,
            insertedSecurityGroups: [],
            updatedSecurityGroups: []
        };
        let processedSecurityGroups = lodash.cloneDeep(this.securityGroupGridData);
        let unchangedSecGroupById = {};

        for(let group of this.unChangedSecurityGroupList){
            unchangedSecGroupById[group.acIdSecgrpRelPk] = lodash.cloneDeep(group);
        }

        for(let group of processedSecurityGroups){
            if (group.acIdSecgrpRelPk && (group.allowMaintainPublicGrids != unchangedSecGroupById[group.acIdSecgrpRelPk].allowMaintainPublicGrids)) {
                group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
                group.dateModified = new Date(group.dateModified);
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
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                this.domain.isEditMode = false;
                this.deletedSecurityGroups = [];
                this.loadData();
                
                // let clonedSecGroupList = lodash.cloneDeep(this.securityGroupGridData);
                // let insertedSecurityGroupMapBySGandBU = {};
                // for (let group of data.insertedSecurityGroups) {
                //     insertedSecurityGroupMapBySGandBU[group.securityGroup] = {};
                //     insertedSecurityGroupMapBySGandBU[group.securityGroup][group.businessUnit] = group;
                // }

                // let updatedSecGroupResponseById = {};
                // for(let group of data.updatedSecurityGroups){
                //     updatedSecGroupResponseById[group.acIdSecgrpRelPk] = group;
                // }

                // for(let group of clonedSecGroupList){
                //     if(!group.acIdSecgrpRelPk){
                //         let newGroup = insertedSecurityGroupMapBySGandBU[group.securityGroup][group.businessUnit];
                //         group.acIdSecgrpRelPk = newGroup.acIdSecgrpRelPk;
                //         group.dateModified = newGroup.dateModified;
                //         group.whoModified = newGroup.whoModified;
                //     } else if (!updatedSecGroupResponseById[group.acIdSecgrpRelPk]) {
                //         let newGroup = updatedSecGroupResponseById[group.acIdSecgrpRelPk];
                //         group.dateModified = newGroup.dateModified;
                //         group.whoModified = newGroup.whoModified;
                //     }
                // }
                // this.securityGroupGridData = clonedSecGroupList;
                // this.unChangedSecurityGroupList = lodash.cloneDeep(this.securityGroupGridData);
            }
        });
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.securityGroupListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.editing = {
            "mode": 'cell',
            allowUpdating: true,
        };
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.securityGroupListGridContainer);

            if (this.securityGroupGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.currentSelectedSecurityGroupRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.securityGroupRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.securityGroupRowData) {
                        this.currentSelectedSecurityGroupRecord = self.securityGroupRowData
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
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.securityGroupListGridContainer, self.securityGroupListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.securityGroupListGridContainer, self.securityGroupListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns) => {
            superCustomizeColumns(columns);
            columns.forEach(function (column) {
                column.allowEditing = false;
                if (column.dataField === 'allowMaintainPublicGrids') {
                    column.allowEditing = true;
                }
            })
        };

        gridConfig.onRowClick = (e) => {
            this.currentSelectedSecurityGroupRecord = e.data
            this.currentRecordIndex = this.securityGroupGridData.indexOf(e.data);
        };

        gridConfig.onEditingStart = (row) => {};

        gridConfig.onRowUpdated = (row) => {
            this.domain.isEditMode = true;
        };

        return gridConfig;
    }

    createNewSecurityGroup() {
        const securityGroupName = prompt("Please enter the security group");
        if (securityGroupName) {
            let securityGroup = {};
            securityGroup.securityGroup = securityGroupName;
            securityGroup.allowMaintainPublicGrids = false;
            securityGroup.businessUnit = this.domain.currentSelectedLoginIdRecord.businessUnit; // TODO: Change it to current selected business unit
            this.securityGroupGridData.push(securityGroup);
            this.domain.isEditMode = true;
        }
    }

    deleteSecurityGroup() {
        if (this.securityGroupGridData.length == 0 || (!this.securityGroupGridData[this.currentRecordIndex])) {
            return;
        }
        const deletedSecGroup = this.securityGroupGridData.splice(this.currentRecordIndex,1);
        const group = deletedSecGroup.pop();
        if (group.acIdSecgrpRelPk){
            group.dateModified = new Date(group.dateModified);
            group.allowMaintainPublicGrids = group.allowMaintainPublicGrids ? 'T' : 'F';
            this.deletedSecurityGroups.push(group);
        }
        this.currentRecordIndex = 0;
        this.domain.isEditMode = true;
    }

    openAllBusinessUnits() {
        this.allBusinessUnitsGridConfig = this.getGridConfigForAllBusinessUnits();
        let params = {
            loginid: this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData = [];
        this.securityGroupListService.getAllBusinessUnitsData(params).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                if (data.allBusinessUnitsData) {
                    this.allBusinessUnitsData = data.allBusinessUnitsData.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc];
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
            loginId: this.domain.currentSelectedLoginIdRecord.loginid,
            businessUnit: this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.auditTrailData = [];
        this.securityGroupListService.getAuditTrailData(params).then(data => {
            let message = data.message;
            if (message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element('#warningModal').modal('show');
            } else {
                if (data.auditTrail) {
                    data.auditTrail = data.auditTrail.map(row => {
                        row.securityDesc = this.vari[0][row.securityDesc];
                        row.managePublicGridSettings = (row.managePublicGridSettings == 'T') ? true : false;
                        row.dateRevised = this.dateToFrmtDateDetailed(row.dateRevised);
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
        }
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
