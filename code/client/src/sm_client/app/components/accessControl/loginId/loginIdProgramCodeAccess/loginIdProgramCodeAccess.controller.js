// LINT_TAG 435D020ED33206267A8404E5955377C6B6D2DEA4F7D603F0AE1E527D1444AB1B
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { openProgramFindForm } from '../../../common/programFindForm/programFindForm.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';
import lodash from "lodash";

class loginIdProgramCodeAccessController extends LoginIdController {
    constructor(loginIdProgramCodeAccessService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('loginidprogramcodeaccess', dataService, loginIdDomain, loginIdProgramCodeAccessService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.loginIdProgramCodeAccessService = loginIdProgramCodeAccessService;
        this.loginIdProgramCodeAccessGridContainer = this.enums.LOGIN_ID_PROGRAM_CODE_ACCESS_GRID_CONTAINER;
        this.loginIdProgramCodeAccessGenericName = this.enums.LOGIN_ID_PROGRAM_CODE_ACCESS_GENERIC_NAME;
        this.loginIdProgramCodeAccessGridData = [];
        this.programCodeHistoryGridContainer = this.enums.LOGIN_ID_PROGRAM_CODE_HISTORY_GRID_CONTAINER;
        this.programCodeHistoryGenericName = this.enums.LOGIN_ID_PROGRAM_CODE_HISTORY_GENERIC_NAM;
        this.programCodeHistoryData = [];
        this.allBusinessUnitsGridContainer = this.enums.LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GRID_CONTAINER;
        this.allBusinessUnitsGenericName = this.enums.LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GENERIC_NAME;
        this.allBusinessUnitsData = [];
        this.loadData();
        this.setMenuItemAccess("ACtsProgAccess319");
        var self = this;
        self.loginIdProgramCodeAccessGridCanEdit = false;
        $scope.$on('tip:logout', () => {
            $log.info("loginIdProgramCodeAccess tip:logout");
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
            self.handleChanges();
        });

        $scope.$on('CANCEL_EDIT_MODE', function () {
            self.cancelEditMode();
        });

        self.mapSource = new DevExpress.data.DataSource({
            "store":    self.loginIdProgramCodeAccessGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        this.loadLoginIdProgramCodeAccess();
        this.loginIdProgramCodeAccessGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdProgramCodeAccessService.getListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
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
            let dataGrid = getGridInstance(self.loginIdProgramCodeAccessGridContainer);

            if (self.loginIdProgramCodeAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedProgramCodeAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes(0);
                    self.programCodeAccessRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.programCodeAccessRowData) {
                        self.domain.currentSelectedProgramCodeAccessRecord = self.programCodeAccessRowData;
                        self.domain.currentSelectedProgramCodeAccessRecordIndex = 0;
                    }
                } else {
                    self.changeSelectedRow();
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
                                self.domain.currentSelectedProgramCodeAccessRecord = self.loginIdProgramCodeAccessGridData[0];
                                self.domain.currentSelectedProgramCodeAccessRecordIndex = 0;
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentSelectedProgramCodeAccessRecord = e.data;
                self.domain.currentSelectedProgramCodeAccessRecordIndex =
                self.loginIdProgramCodeAccessGridData.findIndex(element => element.programCode === self.domain.currentSelectedProgramCodeAccessRecord.programCode);
                self.changeSelectedRow();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdProgramCodeAccessGridContainer, self.loginIdProgramCodeAccessGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdProgramCodeAccessGridContainer, self.loginIdProgramCodeAccessGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    loadLoginIdProgramCodeAccess() {
        if (lodash.get(this, "domain.currentSelectedLoginIdRecord.loginid")) {
            const params = {
                "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
            };

            return this.loginIdProgramCodeAccessService.getLoginIdProgramCodeAccess(params)
                .then(data => {
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (lodash.get(data, "programCodeAccessLoginIdList.length", 0) > 0) {
                            this.loginIdProgramCodeAccessGridData = data.programCodeAccessLoginIdList;
                            if (this.domain.currentSelectedProgramCodeAccessRecordIndex == -1 || this.domain.currentSelectedProgramCodeAccessRecordIndex >= this.loginIdProgramCodeAccessGridData.length) {
                                this.domain.currentSelectedProgramCodeAccessRecordIndex = 0;
                                this.domain.currentSelectedProgramCodeAccessRecord = this.loginIdProgramCodeAccessGridData[0];
                            } else {
                                this.domain.currentSelectedProgramCodeAccessRecord = this.loginIdProgramCodeAccessGridData[this.domain.currentSelectedProgramCodeAccessRecordIndex];
                            }
                        } else {
                            this.loginIdProgramCodeAccessGridData = [];
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.loginIdProgramCodeAccessGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedProgramCodeAccessRecord, false);
    }

    addProgramCodeAccess() {
        angular.element('#programQuery').modal('show');
        openProgramFindForm(this, null, true);
    }

    programFindFormGridClickOK(data) {
        this.dataService.getCurrentDBTime().then(result => {
            let isDuplicate = false;
            lodash.forEach(data, (element) => {
                isDuplicate = isDuplicate || (this.loginIdProgramCodeAccessGridData &&
                    this.loginIdProgramCodeAccessGridData.find(row => row.programCode === element.programCode));
            });
            if (isDuplicate) {
                let warningMessage = this.getVariMessage("DUPLICATE_PROGRAM_CODE_FOR_LOGIN");
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                lodash.forEach(data, (element) => {
                    let newElement = {
                        "programCode":         element.programCode,
                        "programDesc":         element.programDesc,
                        "appliesToFracas":     element.appliesToFracas,
                        "useAutogenTraceInRi": element.useAutogenTraceInRi,
                        "useProgramMrbAppr":   element.useProgramMrbAppr,
                        "revisedBy":           this.dataService.getUser().getUserData().loginId,
                        "dateRevised":         result.data.currentDate
                    };
                    this.loginIdProgramCodeAccessGridData.push(newElement);
                    this.domain.currentSelectedProgramCodeAccessRecordIndex = this.loginIdProgramCodeAccessGridData.length - 1;
                    this.domain.currentSelectedProgramCodeAccessRecord = newElement;
                    let newProgramCodeAccess = {
                        "programCode":       element.programCode,
                        "loginId":           this.domain.currentSelectedLoginIdRecord.loginid,
                        "gProgramCodeRelPk": 0,
                        "businessUnit":      this.domain.currentSelectedLoginIdRecord.businessUnit
                    };
                    this.domain.addOrDeleteProgramCodeAccessList.push(newProgramCodeAccess);
                });
                this.dataModified();
            }
        });
    }

    deleteProgramCodeAccess() {
        let warningMessage = this.getVariMessage("DELETE_REC_YES_NO");
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    let deletedProgramCodeAccess = {
                        "programCode":       this.domain.currentSelectedProgramCodeAccessRecord.programCode,
                        "loginId":           this.domain.currentSelectedLoginIdRecord.loginid,
                        "gProgramCodeRelPk": this.domain.currentSelectedProgramCodeAccessRecord.gProgramCodeRelPk,
                        "businessUnit":      this.domain.currentSelectedLoginIdRecord.businessUnit
                    };
                    this.domain.addOrDeleteProgramCodeAccessList.push(deletedProgramCodeAccess);
                    this.loginIdProgramCodeAccessGridData.splice(this.domain.currentSelectedProgramCodeAccessRecordIndex, 1);
                    if (this.domain.currentSelectedProgramCodeAccessRecordIndex === this.loginIdProgramCodeAccessGridData.length) {
                        this.domain.currentSelectedProgramCodeAccessRecordIndex--;
                    }
                    this.domain.currentSelectedProgramCodeAccessRecord = (this.domain.currentSelectedProgramCodeAccessRecordIndex >= 0)
                        ? this.loginIdProgramCodeAccessGridData[this.domain.currentSelectedProgramCodeAccessRecordIndex]
                        : null;
                    this.dataModified();
                }
            });
    }

    getAuditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProgramCodeAccessService.getHistoryGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.programCodetHistoryGridContainer, self.programCodetHistoryGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                self,
                self.programCodetHistoryGridContainer,
                self.programCodetHistoryGenericName,
                self.gridConfigList,
                self.vari[0]);
        };
        return gridConfig;
    }

    openAuditTrailModal() {
        this.programCodeHistoryGridConfig = this.getAuditTrailGridConfig();
        const params = {
            "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
            "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.programCodeHistoryData = [];
        this.loginIdProgramCodeAccessService.getLoginIdProgramCodeAccessAuditTrail(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.programCodeAccessHistoryData) {
                    this.programCodeHistoryData = data.programCodeAccessHistoryData;
                }
                angular.element("#programCodeAccessAuditTrail").modal('show');
            }
        });
    }

    getAllBusinessUnitsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.loginIdProgramCodeAccessService.getAllBusinessUnitsGridColumns(this.vari[0]);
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
            "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
            "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.allBusinessUnitsData = [];
        this.loginIdProgramCodeAccessService.getLoginIdProgramCodeAccessAllBusinessUnits(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.programCodeAccessBusinessUnitList) {
                    this.allBusinessUnitsData = data.programCodeAccessBusinessUnitList;
                }
                angular.element("#programCodeAccessAllBusinessUnits").modal('show');
            }
        });
    }

    handleChanges() {
        if (lodash.size(this.domain.addOrDeleteProgramCodeAccessList) > 0) {
            let params = {
                "programCodeList": this.domain.addOrDeleteProgramCodeAccessList,
                "businessUnit":    this.domain.currentSelectedLoginIdRecord.businessUnit
            };
            this.domain.addOrDeleteProgramCodeAccessList = [];
            this.loginIdProgramCodeAccessService
                .saveOrUpdateLoginIdProgramCodeAccess(params)
                .then(data => {
                    let message = data.message;
                    if (message) {
                        this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.isEditMode = false;
                        this.loadLoginIdProgramCodeAccess();
                    }
                });
        }
    }

    cancelEditMode() {
        this.domain.addOrDeleteProgramCodeAccessList = [];
        this.domain.isEditMode = false;
        this.loadLoginIdProgramCodeAccess();
    }

    programCodeAccessChanged() {
        this.domain.currentBusinessUnitDataModified = true;
        this.dataModified();
    }
}

export default loginIdProgramCodeAccessController;
