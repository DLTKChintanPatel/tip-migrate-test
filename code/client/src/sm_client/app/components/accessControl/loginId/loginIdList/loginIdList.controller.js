// LINT_TAG 9620D74D2298D810587466DF51431B704EDEFF43A8DD98B12A46141120A2CD36
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
}
    from '../../../grid/grid.controller';
import {
    openDepartmentFindForm
} from "../../../common/departmentFindForm/departmentFindForm.controller";
import {
    openLocationFindForm
} from "../../../common/locationFindForm/locationFindForm.controller";
import {
    openLoginIdFindForm
} from "../../../common/loginIdFindForm/loginIdFindForm.controller";
import {
    openWorkCenterFindForm
} from "../../../common/workCenterFind/workCenterFind.controller";
class loginIdListController extends LoginIdController {
    constructor(loginIdListService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('loginidlist', dataService, loginIdDomain, loginIdListService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.loginIdListService = loginIdListService;
        this.parentScope = $scope.$parent.$parent;
        this.loginIdListGridContainer = this.enums.ACCESS_CONTROL_LOGIN_ID_LIST_GRID_CONTAINER;
        this.loginIdListGenericName = this.enums.ACCESS_CONTROL_LOGIN_ID_LIST_GENERIC_NAME;
        let self = this;
        this.loginIdListGridCanEdit = false; //This grid cannot be edited now since there is no save code.
        this.loadData();

        this.setMenuItemAccess("ACfrmLoginIdSetup318");

        $scope.$on( 'tip:logout', () => {
            $log.info("loginIdList tip:logout");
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

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.loginIdGridData.slice(),
            "paginate": false
        });

        $scope.$on('LOGIN_ID_RECORD_CHANGED', function(event, arg) {
            self.changeSelectedRow();
        });
    }

    loadData() {
        if (this.domain.loginIdGridData) {
            this.loginIdGridData = this.domain.loginIdGridData;
        } else {
            this.loginIdGridData = [];
        }
        this.loginIdListGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdListService.getListGridColumns(this.vari[0]);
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
            "dataSource":            'vm.results',
            "editing.allowUpdating": 'vm.gridcanedit'
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.loginIdListGridContainer);

            if (this.domain.loginIdGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedLoginIdRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {})) ) {
                    e.component.selectRowsByIndexes(0);
                    self.loginIdRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.loginIdRowData) {
                        this.domain.currentSelectedLoginIdRecord = self.loginIdRowData;
                        this.loadLoginIdDetails();
                    }
                } else if ( !this.selectedLoginids && lastSelectedRow ) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentLoginIdGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentLoginIdGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedLoginIdRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(( self.domain.currentLoginIdGridResults[self.domain.currentRecordIndex]));
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            this.selectedLoginids = e.selectedRowsData;
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (this.doubleClickDelay) {
                    this.doubleClickDelay = false;
                    if (this.userCanViewPage('ACtsFormView319')) {
                        this.domain.currentSelectedLoginIdRecord = e.data;
                        this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
                        this.loadLoginIdDetails();
                        this.timeout(() => {
                            this.$state.go("app.accesscontrol.loginid.loginiddetails");
                        }, 300);
                    }
                } else {
                    if (!this.doubleClickDelay) {
                        this.doubleClickDelay = true;
                        this.timeout(() => {
                            if (this.doubleClickDelay) {
                                this.doubleClickDelay = false;
                                this.domain.currentSelectedLoginIdRecord = e.data;
                                this.domain.currentRecordIndex = this.domain.currentLoginIdGridResults.indexOf(e.data);
                                this.loadLoginIdDetails();
                            }
                        }, 305);
                    }
                    //this.domain.currentSelectedLoginIdDetail = {};
                    //this.domain.loginIdCountryCodeGridData = [];
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdListGridContainer, self.loginIdListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdListGridContainer, self.loginIdListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.loginIdListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedLoginIdRecord, false);
    }

    openMassUpdateModal() {
        if (this.selectedLoginids && this.selectedLoginids.length) {
            angular.element("#loginIdMassUpdateModal").modal('show');
        }
    }

    openDepartmentFindFormModal() {
        angular.element("#departmentQuery").modal('show');
        openDepartmentFindForm(this);
    }

    /*
    openLocationFindFormModal() {
        angular.element("#locationQuery").modal('show');
        openLocationFindForm(this);
    }
    */

    openLoginIdFindFormModal() {
        angular.element("#loginIdQuery").modal('show');
        openLoginIdFindForm(this);
    }

    /*
    openWorkCenterFindFormModal() {
        angular.element("#workCenterQuery").modal('show');
        openWorkCenterFindForm(this);
    }
    */
    departmentFindFormGridClickOK(departments) {
        angular.element("#departmentQuery").modal('hide');
        let department = departments[0];
        if (department) {
            this.massUpdateDepartmentNumber = department.deptNumber;
        }
    }

    /*
    locationFindFormGridClickOK(locations) {
        angular.element("#locationQuery").modal('hide');
        let location = locations[0];
        if(location) {
            this.massUpdateLocationCode = location.locateCode;
        }
    }
    */

    loginIdFindFormGridClickOK(logins) {
        angular.element("#loginIdQuery").modal('hide');
        let login = logins[0];
        if (login) {
            this.massUpdateSupervisor = login.loginId;
        }
    }

    /*
    workCenterFindFormGridClickOK(workCenters) {
        angular.element("#workCenterQuery").modal('hide');
        let workCenter = workCenters[0];
        if(workCenter){
            this.massUpdateWorkCenter = workCenter.workCenter;
        }
    }
    */

    clearMassUpdate() {
        //this.massUpdateJobCode = null;
        //this.massUpdateWorkCenter = null;
        this.massUpdateSupervisor = null;
        //this.massUpdateLocationCode = null;
        this.massUpdateDepartmentNumber = null;
        this.massUpdateWhenViewingScreen = null;
        this.massUpdateWhenPrintingReport = null;
    }

    massUpdateClickOk() {
        let params = {
            "selectedLoginids": this.selectedLoginids ? this.selectedLoginids.map(logins => {
                return {
                    "loginid":      logins.loginid,
                    "businessUnit": logins.businessUnit
                };
            }) : [],
            //jobCode: this.massUpdateJobCode,
            //workCenter: this.massUpdateWorkCenter,
            "supervisor":         this.massUpdateSupervisor,
            //locationCode: this.massUpdateLocationCode,
            "departmentNumber":   this.massUpdateDepartmentNumber,
            "whenViewingScreen":  this.massUpdateWhenViewingScreen ? 'T' : 'F',
            "whenPrintingReport": this.massUpdateWhenPrintingReport ? 'T' : 'F'
        };

        this.loginIdListService.massUpdateAcIdBum(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let mapByLoginBU = {};
                for (let login of this.loginIdGridData) {
                    mapByLoginBU[login.loginid] = {};
                    mapByLoginBU[login.loginid][login.businessUnit] = login;
                }
                for (let login of this.selectedLoginids) {
                    if (mapByLoginBU[login.loginid] && mapByLoginBU[login.loginid][login.businessUnit]) {
                        let updatedLogin = mapByLoginBU[login.loginid][login.businessUnit];
                        updatedLogin.supervisor = this.massUpdateSupervisor;
                        updatedLogin.departmentNum = this.massUpdateDepartmentNumber;
                    }
                }
                this.clearMassUpdate();
            }
        }).catch(err => {
            this.clearMassUpdate();
        });
    }
}

export default loginIdListController;
