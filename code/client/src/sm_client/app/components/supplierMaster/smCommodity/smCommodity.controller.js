// LINT_TAG AECE747E103CFA3E4F8AE400BB5328237F9C59C02AF08E2AF41B1DDEA9569496
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow, gridSaveEditData  } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';

class SmCommodityController extends SupplierMasterController {
    constructor(smCommodityService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('smCommodity', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.smCommodityService = smCommodityService;
        this.smCommodityGridContainer = 'smCommodityGridContainer';
        this.smCommodityGenericName = this.enums.SUPPLIER_MASTER_COMMODITY_GENERIC_NAME;
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.messageDialogBoxService = messageDialogBoxService;
        this.smDomainData =  {};
        this.smDomainData.smLine =  {};
        this.gridCancelDisable = true;
        this.$scope = $scope;
        this.$compile = $compile;
        if (!this.domain.accessMap.tsCommCodeStatus7) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsCommCodeStatus7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmCommodityViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmCommodityViewOnly;
        this.comodityCodeList = [];
        this.supplierStatusList1 = [];
        this.smCommodityGridData = [];
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsCommCodeStatus7");
        }

        let self = this;
        this.suppliermasterSelectedRow = this.domain.getCurrentSupplier();
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmCommodityViewOnly = !self.userCanEdit;
                if ( self.isSmCommodityViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadSMCommodityGrid();
            //self.domain.currentSupplierNumber = self.smCommodityGridData[0].supplierNumber;
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmCommodityViewOnly = !self.userCanEdit;
                if ( self.isSmCommodityViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadSMCommodityGrid();
            //self.domain.currentSupplierNumber = self.smCommodityGridData[0].supplierNumber;
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.gridCancelDisable = true;
            self.saveCommodityStatus();
            //self.processMassUpdate();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.gridCancelDisable = true;
            $log.info("cancel");
            self.clickCancel();
        });

        this.checkPrerequisites();
        if (this.vari) {
            this.smCommodityGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smCommodityGridConfig = self.getListGridConfig(self.vari);
            });
        }
        this.loadSMCommodityGrid();
        this.loadSupplierStatusList();
        this.loadCommCodeList();
        this.activate();

        this.smDomainData.smLine =  this.smCommodityGridData;
    }

    activate() {
        super.activate();
        this.applyMenuItemAccess();
    }

    getListGridConfig(vari) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smCommodityService.getListGridColumns(vari[0], this.$scope, this.$compile);
        gridConfig['selection'] =  { "mode": 'multiple' };
        gridConfig['editing'] =  { "mode": 'cell' };
        //gridConfig['editing'] =  { mode: 'row', editEnabled: true};
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'false', //false,
            'editing.allowAdding':   'false'//false
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smCommodityGridContainer);
            this.gridInstance = e.component;
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                this.currentIndex = this.smCommodityGridData.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            // this.domain.setDomainData(e.data);
        };
        gridConfig['onCellClick'] = (e) => {
            $log.info('onCellClick', e);
            if (e.column && (e.column.dataField == "commRefNum" || e.column.dataField == "supplierStatus")) {
                let dataGrid = getGridInstance(this.smCommodityGridContainer);
                dataGrid.selectRows(e.key);
            }
            // this.domain.setDomainData(e.data);
        };
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating: ', e);
            e.cancel = true;
            if (e.newData && e.newData.commRefNum) {
                let isPartNumExist = false;
                for (let i = 0;i < this.smCommodityGridData.length;i++) {
                    if (this.smCommodityGridData[i].commRefNum == e.newData.commRefNum) {
                        e.component.cancelEditData();
                        this.warningMessage = this.vari[0].COMMODITY_CODE_ALREADY_EXIST;
                        angular.element("#warningMess").modal("show");
                        isPartNumExist = true;
                        break;
                    }
                }
                if (!isPartNumExist) {
                    for (let i = 0;i < this.comodityCodeList.length; i++) {
                        if (this.comodityCodeList[i].commRefNum == e.newData.commRefNum) {
                            e.key.commDesc = this.comodityCodeList[i].commDesc;
                            e.cancel = false;
                            break;
                        }
                    }
                }
            } else {
                e.cancel = false;
            }
        };

        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            let defer = $.Deferred();
            this.validateNewCommodity(e.data, defer);
            e.cancel = defer.promise();
        };
        let superCustomizeColumns = gridConfig['customizeColumns'];
        gridConfig['customizeColumns'] = ( columns, refreshColumnOnly) => {
            superCustomizeColumns( columns );
            if (refreshColumnOnly) {
                return;
            }
            let self1 = this;
            $.each(columns, function (index, col) {
                if (col.dataField === 'supplierStatus') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self1.supplierStatusList1.supplierStatusCodes
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'supplierStatus',
                        "displayExpr": 'supplierStatus'
                    };
                    // col.validationRules = [
                    //     {
                    //         type: "required",
                    //         message: self1.vari[0].SUPPLIER_STATUS_BLANK_WARN
                    //     }
                    // ];
                }
                if (col.dataField === 'commRefNum') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self1.comodityCodeList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'commRefNum',
                        "displayExpr": 'commRefNum'
                    };
                    col.validationRules = [
                        // {
                        //     type: "required",
                        //     message: self1.vari[0].ENTER_COMM_CODE
                        // },
                        {
                            "type":               "custom",
                            "context":            self1,
                            "validationCallback": self1.checkDupCommCode
                        }
                    ];
                }
                if (col.dataField === 'commDesc') {
                    col.calculateCellValue = function(rowData) {
                        for (let i = 0;i < self1.comodityCodeList.length; i++) {
                            if (self1.comodityCodeList[i].commRefNum == rowData.commRefNum) {
                                return self1.comodityCodeList[i].commDesc;
                            }
                        }
                    };
                }
            });
        };
        // gridConfig['onRowRemoving'] = (e) => {
        //     $log.info('onRowRemoving', e);
        //     let rowToDelete = e.data;
        //     this.deleteGridRows(rowToDelete);
        // };
        gridConfig['onRowRemoved'] = (e) => {
            $log.info('onRowRemoved', e);
            gridSaveEditData(this.smCommodityGridContainer);
            this.saveCommodityStatus(true);
        };
        gridConfig['onInitNewRow'] = (e) => {
            let newRow = {};
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.component.columnOption("businessUnit", "allowEditing", false);
            e.data.whoModified = this.userData.loginId;
            e.component.columnOption("whoModified", "allowEditing", false);
            e.component.columnOption("dateModified", "allowEditing", false);
            // e.data.supplierStatus = this.domain.currentSupplier.supplierStatus
            // e.component.columnOption("supplierStatus", "allowEditing", false);

            this.newRow = e.data;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.domain.currentSiteCode;
            this.newRow.isSmCreating = 'T';
            this.newRow.isSmUpdating = 'F';
            this.newRow.srCommodityStatusPk = null;

            this.newRow.dateModified = this.newRow.dateModified ? this.frmtDateDetailedToDate(this.newRow.dateModified, true) : null;
        };
        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            this.saveCommodityStatus(e.data);
        };
        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.saveCommodityStatus(e.data);
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smCommodityGridContainer, this.smCommodityGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smCommodityGridContainer, this.smCommodityGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    checkDupCommCode(params) {
        $log.info("checkDupCommCode: " + params.value);
        if ( !params.value ) {
            return true;
        }
        $log.info("smCommodityGridData len = " + params.rule.context.smCommodityGridData.length);
        let self = this;
        let hasVal = params.rule.context.smCommodityGridData.some(function(element, index, array) {
            return element.commRefNum == params.value && element.srCommodityStatusPk != params.validator._validationGroup.key.srCommodityStatusPk;
        });
        if ( hasVal ) {
            params.rule.message = params.rule.context.vari[0].DUPLICATE_COMM_CODE;
            return false;
        } else {
            return true;
        }
    }

    loadCommCodeList() {
        let codeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getCommCodeList(codeRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.comodityCodeList = data.data.commCodeList;
                    this.comodityCodeList.sort((a, b) => (a.commRefNum > b.commRefNum) ? 1 : -1);
                }
            });
    }

    deleteGridRows(rowToDelete) {
        let commodityDeleteRequestDTO = {
            "businessUnit":   this.userData.businessUnit,
            "commRefNum":     rowToDelete.commRefNum,
            "siteCode":       rowToDelete.siteCode,
            "supplierNumber": rowToDelete.supplierNumber
        };
        this.dataService.deleteCommodityStatus(commodityDeleteRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningMess").modal("show");
                }
                $log.info('row deleted');
            });
    }

    loadSupplierStatusList() {
        let baseSupplierRequestDTO = {
            "loginId":            this.userData.loginId,
            "statusCodeType":     'SUPPLIER',
            "businessUnit":       this.userData.businessUnit,
            "appliesToCommodity": 'T',
            "rStatus":            'A'
        };
        this.dataService.getSupplierStatusList(baseSupplierRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element("#warningMess").modal("show");
                } else {
                    this.supplierStatusList1 = data.data;
                    this.supplierStatusList1.supplierStatusCodes.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
                }
            });
    }

    loadSMCommodityGrid() {
        let commodityRequestDTO = {
            "businessUnit":             this.domain.supplierBusinessUnit,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
        };
        let self = this;
        this.dataService.getCommodityStatusList(commodityRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = self.vari[0][data.data.message];
                    if (data.data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smCommodityGridData = data.data.commodityStatusResponseDTO;
                    $log.info("smCommodityGridData len = " + this.smCommodityGridData.length);
                    this.originalCommodityGridData = angular.copy(this.smCommodityGridData);
                }
            });
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData) {
        // return this.smCommodityService.getSmData(rowData);
        return rowData;
    }

    createSM() {
        //Clear domain data
        //this.smTypeListGridConfig = this.getSmTypeListGrid();
        /* this.smCommodityService.getSmTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }else{
                    this.smTypeListGridData = data.smTypes;
                    // this.domain.setCAList(this.caListGridData);
                }
            });
        angular.element('#SmTypeSelect').modal('show'); */
        // this.domain.setDomainData([]);
        // this.navigateToIdentificationTab();
    }

    navigateToIdentificationTab(rowData) {
        var params = { "auditDTO": rowData, "fromState": this.fromState };
        $log.info('navigateToCaIdentification', params);
        super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
        this.navigateToIdentification(params);
    }

    clickAdd() {
        $log.info('clickAdd');
        this.shadowGrid = this.smCommodityGridData;
        let dataGrid = getGridInstance(this.smCommodityGridContainer);
        dataGrid.addRow(this.smCommodityGridContainer);
        this.domain.dataEdited = true;
        this.gridCancelDisable = false;
    }

    setDomainData(result) {
        this.smRecords = result;
    }

    getDomainData() {
        return this.smRecords;
    }

    updateViews() {
        $log.info('updateViews');
        this.smLineItemOrig = jQuery.extend(true, {}, this.smLineItem);
    }

    rowValidation() {
        if (!this.newRow.commRefNum) {
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
            angular.element('#warningMess').modal('show');
        }

        if (!this.newRow.supplierStatus) {
            this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
            angular.element('#warningMess').modal('show');
        }
        return true;
    }

    // saveData() {
    //     this.gridInstance.saveEditData();

    //     let obj = this.shadowGrid.find(o => o.commRefNum === this.newRow.commRefNum && o.commDesc );

    //     if (!this.newRow.commRefNum){
    //         this.warningMessage = this.vari[0].ENTER_COMM_CODE;
    //         angular.element('#warningMess').modal('show');
    //     } else if (obj) {
    //         this.warningMessage = this.vari[0].DUPLICATE;
    //         angular.element('#warningMess').modal('show');
    //     } else if (!this.newRow.supplierStatus){
    //         this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
    //         angular.element('#warningMess').modal('show');
    //     } else {
    //         this.smCommodityGridData = this.dataService.saveCommodityStatus(this.newRow)
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.data.message) {
    //                 this.warningMessage = data.data.message
    //                 angular.element("#warningMess").modal("show")
    //             }
    //         this.loadSMCommodityGrid();
    //         });
    //     }
    // }

    saveCommodityStatus(rowData) {
        $log.info("saveCommodityStatus->rowData:" + rowData);
        let dataGrid = getGridInstance(this.smCommodityGridContainer);
        dataGrid.saveEditData().then( () => {
            if (rowData) {
                rowData.VNumber = this.suppliermasterSelectedRow.supplier;
                rowData.siteCode = this.suppliermasterSelectedRow.siteCode;
                let request = {
                    "srCommodityStatusPk":      rowData.srCommodityStatusPk,
                    "supplierNumber":           this.suppliermasterSelectedRow.supplier,
                    "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                    "businessUnit":             this.userData.businessUnit,
                    "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false,
                    "commRefNum":               rowData.commRefNum,
                    "supplierStatus":           rowData.supplierStatus,
                    "dateModified":             rowData.dateModified ? this.frmtDateDetailedToDate(rowData.dateModified) : null,
                    "whoModified":              rowData.whoModified,
                    "isSmUpdating":             'T',
                    "isSmCreating":             'F'
                };
                return this.dataService.saveCommodityStatus(request)
                    .then(data => {
                        $log.info('Received: ', data);
                        let message = data.data.message;
                        if (message) {
                            if (message.indexOf("exception") >= 0) {
                                this.warningMessage = message;
                            } else {
                                this.warningMessage = this.vari[0][message];
                            }
                            angular.element('#warningMess').modal('show');
                            if (data.data.messageType == 'INFO') {
                                this.smCommodityGridData = data.data.smRecord;
                                this.originalCommodityGridData = this.smCommodityGridData;
                                this.domain.dataEdited = false;
                            }
                        } else {
                            this.smCommodityGridData[this.currentIndex] = data.data.smRecord;
                            this.originalCommodityGridData = this.smCommodityGridData;
                            this.domain.dataEdited = false;
                        }
                    });
            }
        });
    }

    validateNewCommodity(rowData, defer) {
        this.warningMessage = '';
        if (!rowData.commRefNum) {
            this.warningMessage = this.vari[0].ENTER_COMM_CODE;
        }
        if (!rowData.supplierStatus) {
            this.warningMessage = this.vari[0].ENTER_SUPPLIER_STATUS;
        }
        if (this.warningMessage) {
            defer.reject(this.warningMessage);
        } else {
            // defer.resolve();
            // If row data is valid we need to insert the record in first position of the grid. grid doesn't have any inbuild function to do that. In order to do that we need to cancel row insert if all data are valid and Insert the new row manually at 1st position and save it in database.
            defer.reject();
            let dataGrid = getGridInstance(this.smCommodityGridContainer);
            dataGrid.cancelEditData();
            this.smCommodityGridData.unshift(rowData);
            this.saveCommodityStatus(rowData);
        }
    }

    clickDelete() {
        $log.info('clickDelete getSelectedRowKeys', this.gridInstance.getSelectedRowKeys());
        let rowKeys = this.gridInstance.getSelectedRowKeys();

        let self = this;
        // angular.forEach(rowKeys, (row, key) => {
        //     $log.info('clickDelete row', row);
        //     let rIndex = gridGetRowIndexByKey(self.smCommodityGridContainer, row);
        //     gridDeleteRow(self.smCommodityGridContainer, rIndex);
        // });

        if (rowKeys.length > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        angular.forEach(rowKeys, (row, key) => {
                            $log.info('clickDelete row', row);
                            let index = self.smCommodityGridData.indexOf(row);
                            self.smCommodityGridData.splice(index, 1);
                            let orignalIndex = self.originalCommodityGridData.indexOf(row);
                            self.originalCommodityGridData.splice(orignalIndex, 1);
                            self.deleteGridRows(row);
                        });
                    }
                });
        }
    }

    checkPrerequisites() {
        if (angular.isObject(this.domain.currentSiteCode)) {
            this.$state.go('error', { "data": "SITE_CODE not set" });
            angular.element('#warnMess').modal('show');
        }
        if (angular.isObject(this.domain.currentSupplierNumber)) {
            this.$state.go('error', { "data": "SUPPLIER not set" });
            angular.element('#warnMess').modal('show');
        }
    }

    //ddd: Need to change this whole saving method, and make consistant with Part Certification
    processMassUpdate() {
        this.massUpdateRecords = [];
        let dataGrid = getGridInstance(this.smCommodityGridContainer);
        dataGrid.saveEditData().then( data => {
            let keys = this.smCommodityGridData;
            let nr = this.newrow;
            if (keys.length > 0) {
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                    let massUpdateRecord =
                    {
                        "supplierNumber": keys[dataIndex].supplierNumber,
                        "siteCode":       keys[dataIndex].siteCode,
                        "supplierStatus": keys[dataIndex].supplierStatus,
                        "businessUnit":   keys[dataIndex].businessUnit,
                        "whoModified":    keys[dataIndex].whoModified,
                        "commRefNum":     keys[dataIndex].commRefNum,
                        "dateModified":   keys[dataIndex].dateModified ? this.dateToFrmtDate(keys[dataIndex].dateModified) : null,
                        "isSmUpdating":   'T',
                        "isSmCreating":   'F'
                    };
                    if (massUpdateRecord.commRefNum && massUpdateRecord.supplierStatus) {
                        this.massUpdateRecords.push(massUpdateRecord);
                    } else {
                        this.warningMessage = this.vari[0].WARNING_FOR_COMMODITY_CODE_OR_SUPPLIER_STATUS;
                        angular.element('#massUpdate').modal('hide');
                        angular.element('#warningMess').modal('show');
                        return;
                    }
                }

                var params =
                {
                    "commodityRecords":        this.massUpdateRecords,
                    "businessUnit":            this.userData.businessUnit,
                    "masterBusinessUnit":      this.userData.masterBusinessUnit,
                    "activateOutboundRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                    "loginId":                 this.userData.loginId
                };
                this.dataService.processCommodityStatusMassUpdate(params).then(result => {
                    this.loadSMCommodityGrid();
                    this.domain.dataEdited = false;
                });
            }
            angular.element('#massUpdate').modal('hide');
        });
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        let accessType = lodash.get(this, 'userData.menuAccessMap.SRfrmSupplier3.accessType');
        if (accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmCommodityViewOnly = true;
        this.gridCanEdit = false;
    }

    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    clickCancel() {
        let dataGrid = getGridInstance(this.smCommodityGridContainer);
        dataGrid.cancelEditData();
        this.smCommodityGridData = angular.copy(this.originalCommodityGridData);
        this.gridCancelDisable = true;
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.smCommodityGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    disableDeleteButton() {
        return !(this.smCommodityGridData && this.smCommodityGridData.length > 0);
    }
}

export default SmCommodityController;
