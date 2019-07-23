// LINT_TAG 1A70BCC936BDB965502D229DEEF8CBE63805F250AC4FA6A9AFD9ABC90D285FC2
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance } from '../../grid/grid.controller';

class SupplierStatusController extends CodeMaintenanceController {
    constructor(supplierStatusService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope, $compile) {
        super('supplierStatus', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);

        super.activate();
        this.gridContainer = 'gridContainer';
        this.userData = this.dataService.getUser().getUserData();
        this.supplierStatusService = supplierStatusService;
        this.gridInstance = null;
        this.$scope = $scope;
        this.$compile = $compile;
        this.isPnlAslStatusVisible = false;
        this.checkPnlAslStatusVisiblity().then(() => {
            this.gridConfig = this.getGridConfig(); //Load default config from Grid Component
        });

        this.insertDataRow = null; //saves row for reactivate

        /*Based on menu item access set following flag*/
        if (!this.userData.menuAccessMap.SRfrmSrStatus467) {
            this.gridCanEdit = false;
            this.warningMessage = "You are not authorized to access Supplier Status Codes";
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmSrStatus467.accessType == "E") {
            this.gridCanEdit = true;
        } else if (this.userData.menuAccessMap.SRfrmSrStatus467.accessType == "V") {
            this.gridCanEdit = false;
        }

        this.loadSupplierStatusList();
    }

    getGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.supplierStatusService.getSupplierStatusGridColumns(this.vari[0], this.$scope, this.$compile, this.isPnlAslStatusVisible);
        gridConfig['editing'] =  {
            "mode": 'row'
        };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding':   'vm.gridcanedit',
        };
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                console.log("col.dataFiel", col.dataField);
                if (col.dataField === 'statusCode') {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'U', "value": 'U' },
                            { "key": 'D', "value": 'D' },
                            { "key": 'A', "value": 'A' },
                            { "key": '', "value": '' } ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                // if (col.dataField === 'amResult.operationStatus') {
                //     col.lookup = {
                //         dataSource: self.auditCriteriaAndDetails.gOperationStatusList,
                //         valueExpr: 'statusCode',
                //         displayExpr: 'statusCode'
                //     }
                // }
            });
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
        };
        gridConfig['onEditorPreparing'] = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow' && e.dataField == 'statusDesc') {
                e.editorOptions.maxLength = 30;
            }
            if (e.parentType == 'dataRow' && e.dataField == 'supplierStatus') {
                e.editorOptions.maxLength = 20;
                e.editorElement.addClass("uppercase");
            }
        };
        gridConfig['onEditingStart'] = (e) => {
            $log.info('onEditingStart', e);
            e.component.columnOption("supplierStatus", "allowEditing", false);
            if (e.data.businessUnit != this.userData.businessUnit) {
                this.warningMessage = 'You are not authorized to edit this Supplier status code.';
                angular.element('#warningMess').modal('show');
                e.cancel = true;
            }
        };
        gridConfig['onRowUpdated'] = (e) => {
            this.saveRow(e.key);
            $log.info('onRowUpdated', e);
        };
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
            if (e.data.businessUnit != this.userData.businessUnit) {
                e.cancel = true;
                this.warningMessage = 'You are not authorized to delete this Supplier status code.';
                angular.element('#warningMess').modal('show');
            } else {
                let defer = $.Deferred();
                this.deleteRow(e.data, defer);
                e.cancel = defer.promise();
            }
        };
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("statusCode", "allowEditing", true);
            e.component.columnOption("supplierStatus", "allowEditing", true);
            e.component.columnOption("statusDesc", "allowEditing", true);
        };

        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            if (e.data.supplierStatus || e.data.supplierStatus === "" && e.data.supplierStatus !== "") {
                e.data.supplierStatus = angular.uppercase(e.data.supplierStatus);
            }
            if (e.data.statusCode || e.data.statusCode === "" && e.data.statusCode !== "") {
                e.data.statusCode = angular.uppercase(e.data.statusCode);
            }
            if (e.data.supplierStatus && e.data.statusCode) {
                let defer = $.Deferred();
                this.insertRowData = e;
                this.insertRow(e.data, defer, e);
                e.cancel = defer.promise();
            } else {
                if (!e.data.supplierStatus) {
                    this.warningMessage = 'Supplier Status code cannot be left blank.';
                } else {
                    this.warningMessage = 'MRP Status code cannot be left blank.';
                }
                angular.element('#warningMess').modal('show');
                e.cancel = true;
            }
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            var dataGrid = getGridInstance(this.gridContainer);
            var selectedRows = dataGrid.getSelectedRowsData();
            let selectedRow = selectedRows[0];
            let selectedRowIndex = this.supplierStatusListGridData.indexOf(selectedRow);
            if (selectedRowIndex != -1) {
                this.supplierStatusListGridData.splice(selectedRowIndex + 1, 0, e.data);    //Insert row into the grid after the selected row.
                this.supplierStatusListGridData.splice(this.supplierStatusListGridData.length - 1, 1); //Delete the last inserted row which is inserted by grid by default.
            }
        };
        return gridConfig;
    }

    loadSupplierStatusList() {
        let params = {
            "loginId":                this.userData.loginId,
            "businessUnit":           this.userData.businessUnit,
            "statusCodeType":         'ALL',
            "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint
        };
        this.supplierStatusService.getSupplierStatusList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                    // this.warningMessage = "";
                    // angular.element('#warningMess').modal('show');
                }
                this.supplierStatusListGridData = data.supplierStatusCodes;
            });
    }

    saveRow(row) {
        let params = {
            "supplierStatus":               row.supplierStatus,
            "statusDesc":                   row.statusDesc,
            "statusCode":                   row.statusCode,
            "isDescriptionUpdating":        true,
            "isAppliesToSupplierUpdating":  true,
            "isAppliesToPartUpdating":      true,
            "isAppliesToCommodityUpdating": true,
            "isPnAslStatusUpdating":        this.isPnlAslStatusVisible,
            "appliesToPart":                row.appliesToPart,
            "appliesToSupplier":            row.appliesToSupplier,
            "appliesToCommodity":           row.appliesToCommodity,
            "loginId":                      this.userData.loginId,
            "businessUnit":                 this.userData.businessUnit
        };

        if (this.isPnlAslStatusVisible) {
            params.pnAslStatus = row.pnAslStatus === " " ? null : row.pnAslStatus;
        }

        this.supplierStatusService.updateSupplierStatus(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    angular.merge(row, data.srValidStatus);
                }
            });
    }

    deleteRow(row, defer) {
        let params = {
            "supplierStatus": row.supplierStatus,
            "statusDesc":     row.statusDesc,
            "isCodeDeleting": true,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit
        };
        this.supplierStatusService.deleteSupplierStatus(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                this.warningMessage = data.message;
                // angular.element('#warningMess').modal('show');
                defer.reject(this.warningMessage);
            } else {
                defer.resolve();
            }
        });
    }

    insertRow(row, defer, e) {
        let params = {
            "statusCode":         row.statusCode,
            "supplierStatus":     row.supplierStatus,
            "statusDesc":         row.statusDesc,
            "appliesToPart":      row.appliesToPart,
            "appliesToSupplier":  row.appliesToSupplier,
            "appliesToCommodity": row.appliesToCommodity,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
        };

        if (this.isPnlAslStatusVisible) {
            params.pnAslStatus = row.pnAslStatus === " " ? null : row.pnAslStatus;
        }

        this.supplierStatusService.createSupplierStatus(params).then(data => {
            $log.info('Received: ', data);
            if (data.message) {
                if (data.message == "INACTIVE_SUPPLIER_STATUS_CODE_ACCESSED") {
                    $log.info('inactive code message');
                    angular.element('#confirmMess').modal('show');
                    defer.reject("Attempting to Reactivate");
                    e.cancel = true;
                } else {
                    this.warningMessage = data.message;
                    defer.reject(this.warningMessage);
                }
            } else {
                defer.resolve();
            }
        });
    }

    reactivate() {
        $log.info('reactivating Ccode');
        let params = {
            "statusCode":     this.insertRowData.data.statusCode,
            "supplierStatus": this.insertRowData.data.supplierStatus, //main value you cannot set
            "statusDesc":     this.insertRowData.data.statusDesc,
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit
        };
        this.supplierStatusService.reactivateSupplierStatus(params).then(data =>{
            this.insertRowData.data.statusCode = data.srValidStatus.statusCode;
            this.insertRowData.data.statusDesc = data.srValidStatus.statusDesc;
            this.insertRowData.data.appliesToPart = data.srValidStatus.appliesToPart;
            this.insertRowData.data.appliesToSupplier = data.srValidStatus.appliesToSupplier;
            this.insertRowData.data.appliesToCommodity = data.srValidStatus.appliesToCommodity;

            $log.info('Received: ', data);
            this.supplierStatusListGridData.splice(this.supplierStatusListGridData.length - 1, 0, this.insertRowData.data);
            getGridInstance(this.gridContainer).refresh();
        });
    }
    refreshPage() {
        $log.info('reactivate cancelled');
        getGridInstance(this.gridContainer).refresh();
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.gridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.revisedBy, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    checkPnlAslStatusVisiblity() {
        let interfaceProfiles = [];
        let params = {
            'businessUnit': this.userData.businessUnit
        };
        return this.dataService.getInterFaceProfile(params).then(data => {
            if (data.data.message) {
                this.warningMessage = data.data.message;
            } else {
                interfaceProfiles = data.data.interfaceProfileToBuDTO;
            }
            let isCostPointBusinessUnit = false;
            if (interfaceProfiles && interfaceProfiles.length > 0) {
                isCostPointBusinessUnit = interfaceProfiles.find(element => element.profileName === 'DELTEK') ? true : false;
            }
            this.isPnlAslStatusVisible = isCostPointBusinessUnit;
        });
    }
}

export default SupplierStatusController;
