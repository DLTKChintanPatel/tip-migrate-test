// LINT_TAG FFE6664712F013FB3CED4E2ED5C0A74D114FF1F4D0700D3E8AA1F80D796220A5
'use strict';
import $log from 'hlog';
import LoginIdController from '../loginId.controller';
import GridController from '../../../grid/grid.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';

class loginIdSupplierAccessController extends LoginIdController {
    constructor(loginIdSupplierAccessService, dataService, $state, loginIdDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('loginidsupplieraccess', dataService, loginIdDomain, loginIdSupplierAccessService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.loginIdSupplierAccessService = loginIdSupplierAccessService;
        this.parentScope = $scope.$parent.$parent;
        this.loginIdSupplierAccessGridContainer = this.enums.LOGIN_ID_SUPPLIER_ACCESS_GRID_CONTAINER;
        this.loginIdSupplierAccessGenericName = this.enums.LOGIN_ID_SUPPLIER_ACCESS_GENERIC_NAME;
        this.loginIdSupplierAccessGridData = [];
        this.supplierHistoryGridContainer = this.enums.LOGIN_ID_SUPPLIER_HISTORY_GRID_CONTAINER;
        this.supplierHistoryGenericName = this.enums.LOGIN_ID_SUPPLIER_HISTORY_GENERIC_NAME;
        this.supplierHistoryData = [];
        this.domain.defaultSupplier = {};
        this.allBusinessUnitsGridContainer = this.enums.LOGIN_ID_ALL_BUSINESS_UNITS_GRID_CONTAINER;
        this.allBusinessUnitsGenericName = this.enums.LOGIN_ID_ALL_BUSINESS_UNITS_GENERIC_NAME;
        this.allBusinessUnitsData = [];
        this.globalConfigList = {};
        this.userData = this.dataService.getUser().getUserData();
        this.setMenuItemAccess("ACtsSupplierAccess319");
        this.activateBySiteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T';
        this.loadData();
        var self = this;
        this.loginIdSupplierAccessGridCanEdit = !(self.domain.isScreenReadOnly);
        self.result = {};
        $scope.$on('tip:logout', () => {
            $log.info("loginIdSupplierAccess tip:logout");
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
            "store":    this.loginIdSupplierAccessGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        this.loadLoginIdSupplierAccess();
        this.loginIdSupplierAccessGridConfig = this.listGetGridConfig(this);
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.loginIdSupplierAccessService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.editing = {
            "mode": 'cell'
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
            let dataGrid = getGridInstance(self.loginIdSupplierAccessGridContainer);

            if (this.activateBySiteCode) {
                if (!dataGrid.columnOption('siteCode')) {
                    dataGrid.addColumn({
                        "alignment":    'center',
                        "dataField":    'siteCode',
                        "caption":      this.vari[0].SITE_CODE,
                        "visibleIndex": 3,
                        "allowEditing": false
                    });
                } else {
                    dataGrid.columnOption('siteCode', 'allowEditing', false);
                }
            }

            if (this.loginIdSupplierAccessGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedSupplierAccessRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 || !lastSelectedRow) {
                    e.component.selectRowsByIndexes(0);
                    self.supplierAccessRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.supplierAccessRowData) {
                        this.domain.currentSelectedSupplierAccessRecord = self.supplierAccessRowData;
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
                                self.currentSelectedSupplierAccessRecord = self.loginIdSupplierAccessGridData[0];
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

        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            // e.component.columnOption("siteCode", "allowEditing", this.activateBySiteCode);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.currentSelectedSupplierAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onCellClick = (e) => {
            if (e.column && e.column.dataField === "isDefault" && e.data.isDefault === "F" && !this.domain.isScreenReadOnly) {
                // Set the other items to false as there can only be one default
                this.loginIdSupplierAccessGridData.forEach(row => {
                    row.isDefault = 'F';
                });
                e.data.isDefault = 'T';

                // Save the data in domain for use when "Save" is pressed
                this.domain.defaultSupplier.current = e.data;
                this.domain.defaultSupplier.requestData = {
                    "acIdSupplierRelPk": e.data.acIdSupplierRelPk,
                    "loginId":           this.domain.currentSelectedLoginIdRecord.loginid,
                    "businessUnit":      this.domain.currentSelectedLoginIdRecord.businessUnit
                };
                this.dataModified();

                // Select the clicked row
                this.domain.currentSelectedSupplierAccessRecord = e.data;
                this.changeSelectedRow();
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.dataModified();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.loginIdSupplierAccessGridContainer, self.loginIdSupplierAccessGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.loginIdSupplierAccessGridContainer, self.loginIdSupplierAccessGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    loadLoginIdSupplierAccess() {
        if (this.domain.currentSelectedLoginIdRecord && this.domain.currentSelectedLoginIdRecord.loginid) {
            const params = {
                "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
            };

            this.loginIdSupplierAccessService.getLoginIdSupplierAccess(params)
                .then(data => {
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        if (data.loginIdSupplierAccessList) {
                            this.loginIdSupplierAccessGridData = data.loginIdSupplierAccessList;

                            if (data.loginIdSupplierAccessList.length) {
                                this.domain.defaultSupplier.original = data.loginIdSupplierAccessList
                                    .find(supplier => supplier.isDefault === 'T');
                            }
                        } else {
                            this.loginIdSupplierAccessGridData = [];
                        }
                    }
                });
        } else {
            return Promise.resolve();
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.loginIdSupplierAccessGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedSupplierAccessRecord, false);
    }

    addSupplierAccess() {
        // Show the supplier find form
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    deleteSupplierAccess() {
        const deletedSupplierAccess = this.domain.currentSelectedSupplierAccessRecord;

        if (deletedSupplierAccess.isDefault === "T") {
            if (this.loginIdSupplierAccessGridData && this.loginIdSupplierAccessGridData.length > 1) {
                let warningMessage = this.vari[0].DEFAULT_SUPPLIER_DELETE_WARNING_WHEN_MULTIPLE_SUPPLIER_EXIST;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }

        if (!deletedSupplierAccess.new) {
            if (Array.isArray(this.domain.deletedSupplierAccessList)) {
                this.domain.deletedSupplierAccessList.push(deletedSupplierAccess);
            } else {
                this.domain.deletedSupplierAccessList = [ deletedSupplierAccess ];
            }
        }

        const deletedRowIndex = this.loginIdSupplierAccessGridData.indexOf(deletedSupplierAccess);
        this.loginIdSupplierAccessGridData.splice(deletedRowIndex, 1);

        if (Array.isArray(this.domain.newSupplierAccessList)) {
            const deletedNewSupplierIndex = this.domain.newSupplierAccessList.indexOf(deletedSupplierAccess);
            if (deletedNewSupplierIndex !== -1) {
                this.domain.newSupplierAccessList.splice(deletedNewSupplierIndex, 1);
            }
        }

        if (this.loginIdSupplierAccessGridData.length) {
            this.domain.currentSelectedSupplierAccessRecord = this.loginIdSupplierAccessGridData[0];
            this.changeSelectedRow();
        }

        this.dataModified();
    }

    supplierFindFormGridClickOK(data) {
        this.dataService.getCurrentDBTime().then(result => {
            const isDuplicate = this.loginIdSupplierAccessGridData &&
                this.loginIdSupplierAccessGridData.some(row => (row.supplier === data.supplierNumber && row.siteCode === data.siteCode));
            const isFirst = this.loginIdSupplierAccessGridData && this.loginIdSupplierAccessGridData.length;

            if (isDuplicate) {
                let warningMessage = this.vari[0].DUPLICATE_SUPPLIER_FOR_LOGIN;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data && data.supplierNumber) {
                    const newSupplierAccess = {
                        "isDefault":    isFirst ? 'F' : 'T',
                        "supplier":     data.supplierNumber,
                        "supplierName": data.vName,
                        "whoModified":  this.dataService.getUser().getUserData().loginId,
                        "dateModified": result.data.currentDate,
                        "siteCode":     this.activateBySiteCode ? data.siteCode : null,
                        "new":          true,
                        "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
                        "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
                    };

                    if (Array.isArray(this.domain.newSupplierAccessList)) {
                        this.domain.newSupplierAccessList.push(newSupplierAccess);
                    } else {
                        this.domain.newSupplierAccessList = [ newSupplierAccess ];
                    }

                    this.loginIdSupplierAccessGridData.push(newSupplierAccess);

                    if (isFirst) {
                        this.domain.currentSelectedSupplierAccessRecord = newSupplierAccess;
                        this.changeSelectedRow();
                    }

                    this.dataModified();
                    getGridInstance(this.loginIdSupplierAccessGridContainer).refresh();
                }
            }
        });
    }

    validateSupplierAndGetSiteCodes() {
        // Do nothing for now
    }

    getAuditTrailGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.loginIdSupplierAccessService.getHistoryGridColumns(this.vari[0]);
        gridConfig.height = 350;
        gridConfig.stateStoring = initGridStateStoring(self, self.supplierHistoryGridContainer, self.supplierHistoryGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e,
                self,
                self.supplierHistoryGridContainer,
                self.supplierHistoryGenericName,
                self.gridConfigList,
                self.vari[0]);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.supplierHistoryGridContainer);

            if (this.activateBySiteCode && !dataGrid.columnOption('siteCode')) {
                dataGrid.addColumn({
                    "alignment":    'center',
                    "dataField":    'siteCode',
                    "caption":      this.vari[0].SITE_CODE,
                    "visibleIndex": 4
                });
            }
        };

        return gridConfig;
    }

    openAuditTrailModal() {
        this.supplierHistoryGridConfig = this.getAuditTrailGridConfig();
        const params = {
            "loginId":      this.domain.currentSelectedLoginIdRecord.loginid,
            "businessUnit": this.domain.currentSelectedLoginIdRecord.businessUnit
        };
        this.supplierHistoryData = [];
        this.loginIdSupplierAccessService.getLoginIdSupplierAccessAuditTrail(params).then(data => {
            let message = data.message;
            if (message) {
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginIdSupplierAccessHistoryList) {
                    this.supplierHistoryData = data.loginIdSupplierAccessHistoryList;
                }
            }
        });
        angular.element("#supplierAccessAuditTrail").modal('show');
    }

    getAllBusinessUnitsGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.loginIdSupplierAccessService.getAllBusinessUnitsGridColumns(this.vari[0]);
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.allBusinessUnitsGridContainer);

            if (this.activateBySiteCode && !dataGrid.columnOption('siteCode')) {
                dataGrid.addColumn({
                    "alignment":    'center',
                    "dataField":    'siteCode',
                    "caption":      this.vari[0].SITE_CODE,
                    "visibleIndex": 4
                });
            }
        };

        return gridConfig;
    }

    openAllBusinessUnitsModal() {
        this.allBusinessUnitsGridConfig = this.getAllBusinessUnitsGridConfig();
        const params = {
            "loginId": this.domain.currentSelectedLoginIdRecord.loginid
        };
        this.allBusinessUnitsData = [];
        this.loginIdSupplierAccessService.getLoginIdSupplierAccessAllBusinessUnits(params).then(data => {
            let message = data.message;
            if (message) {
                message = this.vari[0][message] ? this.vari[0][message] : message;
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.loginIdSupplierAccessBusinessUnitList) {
                    this.allBusinessUnitsData = data.loginIdSupplierAccessBusinessUnitList;
                }
            }
        });
        angular.element("#supplierAccessAllBusinessUnits").modal('show');
    }

    handleChanges() {
        const supplierAccessPromises = [];

        if (this.domain.newSupplierAccessList && this.domain.newSupplierAccessList.length) {
            const { areAllNewItems, defaultItem } = this.loginIdSupplierAccessGridData.reduce((result, item) => {
                result.areAllNewItems = result.areAllNewItems && item.new;
                if (item.isDefault === 'T') {
                    result.defaultItem = item;
                }
                return result;
            }, { "areAllNewItems": true });

            let supplierAccessSavePromise;

            if (this.domain.newSupplierAccessList.length && areAllNewItems) {
                supplierAccessSavePromise = this.loginIdSupplierAccessService
                    .addSupplierAccess([ defaultItem ])
                    .then(() => this.loginIdSupplierAccessService
                        .addSupplierAccess(this.domain.newSupplierAccessList.filter(item => {
                            return item.isDefault !== 'T';
                        })))
                    .catch(error => {
                        $log(error);
                        return Promise.reject(error);
                    });
            } else {
                supplierAccessSavePromise = this.loginIdSupplierAccessService.addSupplierAccess(this.domain.newSupplierAccessList);
            }
            supplierAccessPromises.push(supplierAccessSavePromise);
        }

        if (this.domain.deletedSupplierAccessList && this.domain.deletedSupplierAccessList.length) {
            const supplierAccessDeletePromise = this.loginIdSupplierAccessService.deleteSupplierAccess(this.domain.deletedSupplierAccessList);
            supplierAccessPromises.push(supplierAccessDeletePromise);
        }

        return Promise
            .all(supplierAccessPromises)
            .then(() => {
                const needUpdateDefault = this.domain.defaultSupplier.original &&
                    this.domain.defaultSupplier.current &&
                    this.domain.defaultSupplier.original.acIdSupplierRelPk !== this.domain.defaultSupplier.current.acIdSupplierRelPk &&
                    !this.domain.defaultSupplier.current.new;

                if (needUpdateDefault) {
                    return this.loginIdSupplierAccessService.setDefaultLoginIdSupplierAccess(this.domain.defaultSupplier.requestData);
                }
            })
            .then(() => {
                this.domain.isEditMode = false;
                this.domain.newSupplierAccessList = [];
                this.domain.deletedSupplierAccessList = [];
                this.loadLoginIdSupplierAccess();
            });
    }

    cancelEditMode() {
        this.domain.newSupplierAccessList = [];
        this.domain.deletedSupplierAccessList = [];
        this.domain.isEditMode = false;

        this.loadLoginIdSupplierAccess();
    }
}

export default loginIdSupplierAccessController;
