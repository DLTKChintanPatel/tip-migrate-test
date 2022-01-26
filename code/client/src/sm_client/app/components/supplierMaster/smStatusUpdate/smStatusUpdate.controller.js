// LINT_TAG 9EE7729543693E8281299C6A92D79A9E1C4C659827CF1999D029C61F54A20C8F
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridAddRow, gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, gridSelectRows, gridSaveEditData, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';

class SmStatusUpdateController extends SupplierMasterController {
    constructor(smStatusUpdateService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('smStatusUpdate', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.fromState = $stateParams.fromState;
        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.smStatusUpdateService = smStatusUpdateService;
        this.smSupplierStatusGridContainer = this.enums.SUPPLIER_STATUS_GRID_CONTAINER;
        this.smSupplierStatusGridGenericName = this.enums.SUPPLIER_STATUS_GRID_GENERIC_NAME;
        this.statusCodes = [];
        this.smSupplierStatusGridData = [];
        this.$scope = $scope;
        this.$compile = $compile;
        this.messageDialogBoxService = messageDialogBoxService;

        if (this.vari) {
            this.smSupplierStatusGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smSupplierStatusGridConfig = self.getListGridConfig(self.vari);
            });
        }
        if (!this.domain.accessMap.tsPartStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsPartStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsPartStatus7");
        }

        let self = this;
        let promise;

        $log.info("stateParams: ", this.stateParams);
        if ( this.stateParams.params.amsn ) {
            // get main record
            let supCond = { "columnValue": 2, "operationValue": "1", "criteriaValue": [ this.stateParams.params.supplier ] };
            let siteCond = { "columnValue": 18, "operationValue": "31", "criteriaValue": [ this.stateParams.params.siteCode ] };
            let crit = null;
            if (this.userData.businessUnitObj.activateSupplierBySiteCode == 'T') {
                crit = { "relation": "AND", "conditions": [ supCond, siteCond ] };
            } else {
                crit = { "relation": "AND", "conditions": [ supCond ] };
            }
            let params = {};
            params.queryType = "SM";
            params.conditions = JSON.stringify(crit);
            this.userCanEdit = this.userCanEdit && !this.stateParams.params.readOnly;
            this.domain.fromSn = this.stateParams.params.amsn;
            this.domain.doneReturn = this.stateParams.params.returnDest;

            promise = this.dataService.getSupplierListData(params).then( result => {
                $log.info("from stateParams result: ", result);
                let data = result.data;
                if (data.message) {
                    self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                        self.goDone();
                    });
                } else {
                    if (data.supplierListResponseDTO && data.supplierListResponseDTO.length > 0) {
                        self.domain.setSupplierList(data.supplierListResponseDTO);
                        self.domain.setCurrentSupplier(self.domain.supplierList[0]);
                        self.domain.setSupplierSelected(true);
                    } else {
                        self.messageDialogBoxService.show("SUPPLIER_NOT_FOUND", self.enums.MESSAGE_DIALOG_BOX.OK).then( () => {
                            self.goDone();
                        });
                    }
                }
            });
        } else {
            promise = new Promise(function(resolve, reject) {
                resolve();
            });
        }

        promise.then( () => {
            this.isSmStatusUpdateViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
            this.gridCanEdit = !this.isSmStatusUpdateViewOnly;
            this.loadStatusCodeList();

            this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
            if (this.suppliermasterSelectedRow) {
                this.loadSupplierStatus();
            }
            this.applyMenuItemAccess();
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            self.suppliermasterSelectedRow = self.domain.getCurrentSupplier();
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmStatusUpdateViewOnly = !self.userCanEdit;
                if ( self.isSmStatusUpdateViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            if (self.suppliermasterSelectedRow) {
                self.loadSupplierStatus();
            }
            self.applyMenuItemAccess();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveSupplierStatus();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            $log.info("cancel");
            self.cancelEditData();
        });
    }

    getListGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smStatusUpdateService.getSupplierStatusGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['editing'] =  {
            "mode": 'cell'
        };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierStatus') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self.statusCodes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'supplierStatus',
                        "displayExpr": 'supplierStatus'
                    };
                }
            });
        };
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == "dataRow") {
                e.editorOptions.disabled = !e.row.isNewRow;
            }
            if (e.dataField == "supplierStatus") {
                e.editorOptions.onValueChanged = function (args) {
                    $log.info('onValueChanged', args);
                    self.onStatusCodeChange(args.value);
                };
            }
        };
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            let currentRow = gridGetRowIndexByKey(this.smSupplierStatusGridContainer, e.key);
            if (this.selectedRowIndex !== currentRow) {
                gridSelectRows(this.smSupplierStatusGridContainer, e.key, false);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            gridSaveEditData(this.smSupplierStatusGridContainer);
            this.saveSupplierStatus(true);
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.loginid = this.userData.loginId;
            e.data.businessUnit = this.userData.businessUnit;
            e.data.siteCode = this.suppliermasterSelectedRow.siteCode;
            e.data.CDatetime = this.dateToFrmtDate(new Date());
        };
        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            let defer = $.Deferred();
            this.validateNewStatus(e.data, defer);
            e.cancel = defer.promise();
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.saveSupplierStatus(e.data);
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smSupplierStatusGridContainer, this.smSupplierStatusGridGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smSupplierStatusGridContainer, this.smSupplierStatusGridGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    loadSupplierStatus() {
        let request = {
            "loginId":                     this.userData.loginId,
            "supplierNumber":              this.suppliermasterSelectedRow.supplier,
            "siteCode":                    this.domain.getCurrentSiteCode() ? this.domain.getCurrentSiteCode() : null,
            "businessUnit":                this.domain.supplierBusinessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "manageSupplierBySiteCode":    this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
            "defaultBusinessUnitSiteCode": this.userData.businessUnitObj.defaultSiteCode
        };
        // TODO wrong manageSupplierBySiteCode, should be from supplierBusinessUnit, not user
        this.smStatusUpdateService.loadSupplierStatus(request)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    if (data.message.indexOf("exception") >= 0) {
                        this.warningMessage = data.message;
                    } else {
                        this.warningMessage = this.vari[0][data.message];
                    }
                    if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    //this.$state.go('error', { "data": this.warningMessage });
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smSupplierStatusGridData = data.supplierStatusList;
                }
            });
    }

    loadStatusCodeList() {
        let params = {
            "loginId":           this.userData.loginId,
            "businessUnit":      this.userData.businessUnit,
            "statusCodeType":    'SUPPLIER',
            "appliesToSupplier": 'T',
            "rStatus":           'A'
        };
        this.smStatusUpdateService.getSupplierStatusList(params)
            .then(data => {
                $log.info('Received: ', data);
                this.statusCodes = data.supplierStatusCodes;
                this.statusCodes.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
            });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    // navToAddressTab() {
    //     angular.element("#warningMess").modal('hide');
    //     this.$state.go('app.suppliermaster.smaddress');
    // }

    saveSupplierStatus(rowData) {
        $log.info("rowData: " + rowData);
        let self = this;
        let dataGrid = getGridInstance(self.smSupplierStatusGridContainer);
        dataGrid.saveEditData().then( () => {
            if (rowData) {
                rowData.VNumber = self.suppliermasterSelectedRow.supplier;
                rowData.siteCode = self.suppliermasterSelectedRow.siteCode;
                let request = {
                    "loginId":                     self.userData.loginId,
                    "businessUnit":                self.userData.businessUnit,
                    "masterBusinessUnit":          self.userData.masterBusinessUnit,
                    "supplierNumber":              self.suppliermasterSelectedRow.supplier,
                    "siteCode":                    self.suppliermasterSelectedRow.siteCode,
                    "manageSupplierBySiteCode":    self.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
                    "defaultBusinessUnitSiteCode": self.userData.businessUnitObj.defaultSiteCode,
                    "supplierStatus":              rowData
                };
                return self.smStatusUpdateService.saveSupplierStatus(request, true)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                self.warningMessage = message;
                            } else {
                                self.warningMessage = self.vari[0][message];
                            }
                            angular.element('#warningMess').modal('show');
                            if (data.messageType == 'INFO') {
                                self.smSupplierStatusGridData = data.supplierSupplierStatus;
                                self.domain.dataEdited = false;
                            }
                        } else {
                            //this.loadStatusCodeList();
                            self.domain.dataEdited = false;
                        }
                    });
            }
        });
    }

    clickAdd() {
        $log.info('clickAdd');

        gridAddRow(this.smSupplierStatusGridContainer);
        this.domain.dataEdited = true;
        //this.smPartStatusGridConfig.gridAddRow(this.smPartStatusGridContainer);
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smSupplierStatusGridContainer);
        return rows[0];
    }

    onStatusCodeChange(val) {
        var dataGrid = getGridInstance(this.smSupplierStatusGridContainer);
        let self = this;
        for (var i = 0; i < self.statusCodes.length; i++) {
            var statusCodeDetails = self.statusCodes[i];
            if (statusCodeDetails.supplierStatus !== val) {
                continue;
            }
            dataGrid.cellValue(0, "supplierStatus", statusCodeDetails.supplierStatus);
            dataGrid.cellValue(0, "newStatus", statusCodeDetails.statusCode);
            dataGrid.cellValue(0, "statusDescription", statusCodeDetails.statusDesc);
            break;
        }
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V" ||
            this.userData.menuAccessMap.SRtsStatusUpdates7.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmStatusUpdateViewOnly = true;
        this.gridCanEdit = false;
    }

    validateNewStatus(rowData, defer) {
        this.warningMessage = '';
        if (!rowData.supplierStatus) {
            this.warningMessage = this.vari[0].SUPPLIER_STATUS_BLANK_WARN;
        }
        if (!rowData.creason) {
            this.warningMessage = this.vari[0].REASON_STATUS_CHANGED_BLANK_WARN;
        }
        if (this.warningMessage) {
            defer.reject(this.warningMessage);
        } else {
            // defer.resolve();
            // If row data is valid we need to insert the record in first position of the grid. grid doesn't have any inbuild function to do that. In order to do that we need to cancel row insert if all data are valid and Insert the new row manually at 1st position and save it in database.
            defer.reject();
            let dataGrid = getGridInstance(this.smSupplierStatusGridContainer);
            dataGrid.cancelEditData();
            this.smSupplierStatusGridData.unshift(rowData);
            this.saveSupplierStatus(rowData);
        }

        // return this.warningMessage? false : true;
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.smSupplierStatusGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.loginid, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    cancelEditData() {
        let dataGrid = getGridInstance(this.smSupplierStatusGridContainer);
        dataGrid.cancelEditData();
    }
}

export default SmStatusUpdateController;
