// LINT_TAG 98FFF0B9DF11BDE8777037ACF503A3DB6636EFDA5E88F7C73AD69F29C5D449A1
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class loginIdProjectAccessController extends LoginIdController {
    constructor(loginIdProjectAccessService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('loginidprojectaccess', dataService, loginIdDomain, loginIdProjectAccessService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.loginIdProjectAccessService = loginIdProjectAccessService;
        this.parentScope = $scope.$parent.$parent;
        this.loginIdProjectAccessGridContainer = this.enums.LOGIN_ID_SUPPLIER_ACCESS_GRID_CONTAINER;
        this.loginIdProjectAccessGenericName = this.enums.LOGIN_ID_SUPPLIER_ACCESS_GENERIC_NAME;
        this.loginIdProjectAccessGridData = [];
        this.projectHistoryGridContainer = this.enums.LOGIN_ID_SUPPLIER_HISTORY_GRID_CONTAINER;
        this.projectHistoryGenericName = this.enums.LOGIN_ID_SUPPLIER_HISTORY_GENERIC_NAME;
        this.projectHistoryData = [];
        this.domain.defaultProject = {};
        this.allBusinessUnitsGridContainer = this.enums.LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GRID_CONTAINER;
        this.allBusinessUnitsGenericName = this.enums.LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GENERIC_NAME;
        this.allBusinessUnitsData = [];
        this.globalConfigList = {};
        this.loadData();
        this.setMenuItemAccess("ACtsProjAccess319");
        var self = this;
        this.loginIdProjectAccessGridCanEdit = false;
        self.result = {};
        $scope.$on('tip:logout', () => {
            $log.info("loginIdProjectAccess tip:logout");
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

        $scope.$on('LOGIN_ID_RECORD_CHANGED', this.loadData.bind(this));

        $scope.$on('LOGIN_ID_SAVE_CHANGES', this.handleChanges.bind(this));

        $scope.$on('CANCEL_EDIT_MODE', this.cancelEditMode.bind(this));

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.loginIdProjectAccessGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        this.loadLoginIdProjectAccess();
        this.loginIdProjectAccessGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdProjectAccessService.getListGridColumns(this.vari[0]);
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
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.loginIdProjectAccessGridContainer);

            if (this.loginIdProjectAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedProjectAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes(0);
                    self.projectAccessRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.projectAccessRowData) {
                        this.domain.currentSelectedProjectAccessRecord = self.projectAccessRowData;
                    }
                } else {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.loginIdSupplierAccessGridData = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.loginIdSupplierAccessGridData = items;
                            if (!self.domain.firstLoad) {
                                self.currentSelectedProjectAccessRecord = self.loginIdProjectAccessGridData[0];
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedProjectAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdProjectAccessGridContainer, self.loginIdProjectAccessGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdProjectAccessGridContainer, self.loginIdProjectAccessGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    loadLoginIdProjectAccess() {
        if (this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            const params = {
                "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
            };

            this.loginIdProjectAccessService.getLoginIdProjectAccess(params)
                .then(data => {
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.projectAccessLoginIdList && data.projectAccessLoginIdList.length) {
                            this.loginIdProjectAccessGridData = data.projectAccessLoginIdList;
                            // const uniqueRStatusList = Array.from(new Set(data.projectAccessLoginIdList.map(item => item.rStatus)));
                            // this.allowOrDeny = uniqueRStatusList.length === 1
                            //     ? uniqueRStatusList[0]
                            //     : undefined;
                        } else {
                            this.loginIdProjectAccessGridData = [];
                            // this.allowOrDeny = 'I';
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.loginIdProjectAccessGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedProjectAccessRecord, false);
    }

    addProjectAccess() {
        // Show the project find form
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, null, false, true);
    }

    deleteProjectAccess() {
        const deletedProjectAccess = this.domain.currentSelectedProjectAccessRecord;

        if (this.deleteProjectAccess.isDefault) {
            return;
        }

        if (!deletedProjectAccess.new) {
            if (Array.isArray(this.domain.deletedProjectAccessList)) {
                this.domain.deletedProjectAccessList.push(deletedProjectAccess);
            } else {
                this.domain.deletedProjectAccessList = [ deletedProjectAccess ];
            }
        }

        const deletedRowIndex = this.loginIdProjectAccessGridData.indexOf(deletedProjectAccess);
        this.loginIdProjectAccessGridData.splice(deletedRowIndex, 1);

        if (Array.isArray(this.domain.newProjectAccessList)) {
            const deletedNewProjectIndex = this.domain.newProjectAccessList.indexOf(deletedProjectAccess);
            if (deletedNewProjectIndex !== -1) {
                this.domain.newProjectAccessList.splice(deletedNewProjectIndex, 1);
            }
        }

        if (this.loginIdProjectAccessGridData.length) {
            this.domain.currentSelectedProjectAccessRecord = this.loginIdProjectAccessGridData[0];
            this.changeSelectedRow();
        }

        this.dataModified();
    }

    projectFindFormGridClickOK([ data ]) {
        this.dataService.getCurrentDBTime().then(result => {
            const isDuplicate = this.loginIdProjectAccessGridData &&
                this.loginIdProjectAccessGridData.some(row => row.project === data.project);
            const isFirst = this.loginIdProjectAccessGridData && this.loginIdProjectAccessGridData.length;

            if (isDuplicate) {
                angular.element('#projectQuery').modal('hide');
                let warningMessage = this.vari[0].DUPLICATE_PROJECT_FOR_LOGIN ? this.vari[0].DUPLICATE_PROJECT_FOR_LOGIN : 'DUPLICATE_PROJECT_FOR_LOGIN';
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const newProjectAccess = {
                    "project":        data.project,
                    "contract":       data.contract,
                    "whoModified":    this.dataService.getUser().getUserData().loginId,
                    "dateModified":   result.data.currentDate,
                    "priorityRating": data.priorityRating,
                    "new":            true,
                    "rStatus":        this.domain.currentBusinessUnitDetail.projectAccess == "D" ? "I" : "A",
                    "loginId":        this.domain.currentSelectedLoginIdRecord.loginid,
                    "businessUnit":   this.domain.currentSelectedLoginIdRecord.businessUnit
                };

                if (Array.isArray(this.domain.newProjectAccessList)) {
                    this.domain.newProjectAccessList.push(newProjectAccess);
                } else {
                    this.domain.newProjectAccessList = [ newProjectAccess ];
                }

                // if (!this.loginIdProjectAccessGridData.length) {
                //     this.allowOrDeny = newProjectAccess.rStatus;
                // } else if (this.allowOrDeny !== newProjectAccess.rStatus) {
                //     this.allowOrDeny = undefined;
                // }

                this.loginIdProjectAccessGridData.push(newProjectAccess);

                if (isFirst) {
                    this.changeSelectedRow(newProjectAccess);
                }

                angular.element('#projectQuery').modal('hide');
                this.dataModified();
            }
        });
    }

    getAuditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProjectAccessService.getHistoryGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.projectHistoryGridContainer, self.projectHistoryGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                self,
                self.projectHistoryGridContainer,
                self.projectHistoryGenericName,
                self.gridConfigList,
                self.vari[0]);
        };
        return gridConfig;
    }

    openAuditTrailModal() {
        this.projectHistoryGridConfig = this.getAuditTrailGridConfig();
        const params = {
            "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
            "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.projectHistoryData = [];
        this.loginIdProjectAccessService.getLoginIdProjectAccessAuditTrail(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.gProjectIdRelAuditList) {
                    this.projectHistoryData = data.gProjectIdRelAuditList;
                }
            }
        });
        angular.element("#projectAccessAuditTrail").modal('show');
    }

    getAllBusinessUnitsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProjectAccessService.getAllBusinessUnitsGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(this,
            this.allBusinessUnitsGridContainer,
            this.allBusinessUnitsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                this,
                this.allBusinessUnitsGridContainer,
                this.allBusinessUnitsGenericName,
                this.gridConfigList,
                this.vari[0]);
        };
        return gridConfig;
    }

    openAllBusinessUnitsModal() {
        this.allBusinessUnitsGridConfig = this.getAllBusinessUnitsGridConfig();
        const params = {
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData = [];
        this.loginIdProjectAccessService.getLoginIdProjectAccessAllBusinessUnits(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.projectAccessBusinessUnitList) {
                    this.allBusinessUnitsData = data.projectAccessBusinessUnitList;
                }
            }
        });
        angular.element("#projectAccessAllBusinessUnits").modal('show');
    }

    handleChanges() {
        const projectAccessPromises = [];

        if (this.domain.newProjectAccessList && this.domain.newProjectAccessList.length) {
            const projectAccessSavePromise = this.loginIdProjectAccessService.addProjectAccess(this.domain.newProjectAccessList);
            projectAccessPromises.push(projectAccessSavePromise);
        }

        if (this.domain.deletedProjectAccessList && this.domain.deletedProjectAccessList.length) {
            const projectAccessDeletePromise = this.loginIdProjectAccessService.deleteProjectAccess(this.domain.deletedProjectAccessList);
            projectAccessPromises.push(projectAccessDeletePromise);
        }

        // let accessType = this.domain.currentBusinessUnitDetail.projectAccess == "D"? "I" :"A";

        // if (this.domain.currentBusinessUnitDetail.projectAccess) {
        //     const allProjectsForUpdate = this.loginIdProjectAccessGridData
        //         .filter(row => row.rStatus !== accessType)
        //         .map(row => row.project);

        //     const uniqueProjectsForUpdate = [...new Set(allProjectsForUpdate)];
        //     const allowOrDenyProjectPromise = this.loginIdProjectAccessService.allowOrDenyProjects({
        //         projects: uniqueProjectsForUpdate,
        //         allowOrDeny: accessType
        //     });
        //     projectAccessPromises.push(allowOrDenyProjectPromise);
        // }

        this.domain.newProjectAccessList = [];
        this.domain.deletedProjectAccessList = [];
        // this.allowOrDeny = undefined;

        return Promise
            .all(projectAccessPromises)
            .then(() => {
                this.domain.isEditMode = false;
                this.loadLoginIdProjectAccess();
            });
    }

    cancelEditMode() {
        this.domain.newProjectAccessList = [];
        this.domain.deletedProjectAccessList = [];
        // this.allowOrDeny = undefined;
        this.domain.isEditMode = false;

        this.loadLoginIdProjectAccess();
    }

    projectAccessChanged() {
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }
}

export default loginIdProjectAccessController;
