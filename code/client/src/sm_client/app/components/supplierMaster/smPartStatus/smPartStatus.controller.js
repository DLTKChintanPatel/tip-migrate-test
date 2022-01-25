// LINT_TAG 19DA38AFC4F23B2B53F9694A6051D2E7FB0D6003DE048FD7952357B43797E464
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';

class SmPartStatusController extends SupplierMasterController {
    constructor(smPartStatusService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('smPartStatus', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.smPartStatusService = smPartStatusService;
        this.smPartStatusGridContainer = 'smPartStatusGridContainer';
        this.smPartStatusGenericName = this.enums.SUPPLIER_MASTER_PARTS_STATUS_GENERIC_NAME;
        this.srSetup = {};
        this.$scope = $scope;
        this.messageDialogBoxService = messageDialogBoxService;

        let self = this;
        this.$compile = $compile;
        this.loadGVendor().then(data =>{
            $log.info("constructor GVendor");
            if (this.vari) {
                this.smPartStatusGridConfig = this.getListGridConfig(this.vari, this.srSetup);
            } else {
                $scope.$on('LANGUAGE_READY', function (event, arg) {
                    self.vari = self.dataService.returnLanguage();
                    self.smPartStatusGridConfig = self.getListGridConfig(self.vari, this.srSetup);
                });
            }
        });

        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData = {};
        this.smDomainData.smLine = {};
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
        $log.info("tsPartStatus7: " + this.domain.accessMap.tsPartStatus7);

        this.isSmPartStatusViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmPartStatusViewOnly;
        this.newRow = {};
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsPartStatus7");
        }

        //this.checkPrerequisites();

        this.loadSupplierStatusList();
        this.loadHostOrganizationList();

        this.loadSMPartStatusGrid();
        $scope.$on('SITE_CODE_CHANGED', function (event, arg) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmPartStatusViewOnly = !self.userCanEdit;
                if ( self.isSmPartStatusViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadSMPartStatusGrid();
        });

        $scope.$on('SUPPLIER_CHANGED', function (event, arg) {
            //self variable is a workaround to access scope variable in events
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmPartStatusViewOnly = !self.userCanEdit;
                if ( self.isSmPartStatusViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.loadSMPartStatusGrid();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            //self.activate();
            self.clickCancel();
        });

        this.applyMenuItemAccess();
    }

    getListGridConfig(vari, srSetup) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smPartStatusService.getListGridColumns(this.vari[0], srSetup, this.$scope, this.$compile);
        gridConfig['selection'] = { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'cell' };
        //gridConfig['editing'] = { mode: 'row', editEnabled: true };
        gridConfig['bindingOptions'] = {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smPartStatusGridContainer);
            this.gridInstance = e.component;
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                this.currentIndex = this.smPartStatusGridData.indexOf(e.selectedRowsData[0]);
                //this.currentIndex = this.smDomainData.smLine.indexOf(e.selectedRowsData[0]);
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            // this.domain.setDomainData(e.data);
        };
        gridConfig['onCellClick'] = (e) => {
            $log.info('onCellClick', e);
            if (e.column.dataField == "partNumber" || e.column.dataField == "supplierStatus" || e.column.dataField == "hostOrganization" || e.column.dataField == "effectiveFrom" || e.column.dataField == "effectiveTo") {
                let dataGrid = getGridInstance(this.smPartStatusGridContainer);
                dataGrid.selectRows(e.key);
            }
            // this.domain.setDomainData(e.data);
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
                                "store": self1.supplierStatusList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'supplierStatus',
                        "displayExpr": 'supplierStatus'
                    };
                }
                if (col.dataField === 'hostOrganization') {
                    col.lookup = {
                        "dataSource": function (options) {
                            var dataSourceConfiguration = {
                                "store": self1.hostOrganizationList
                            };
                            return dataSourceConfiguration;
                        },
                        "valueExpr":   'name',
                        "displayExpr": 'name'
                    };
                }
            });
        };
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
            this.rowToDelete = e.data;
            let partStatusDeleteRequestDTO = {
                "businessUnit":     this.userData.businessUnit,
                "siteCode":         this.rowToDelete.siteCode,
                "supplierNumber":   this.rowToDelete.supplierNumber,
                "supplierStatus":   this.rowToDelete.supplierStatus,
                "effectiveFrom":    this.rowToDelete.effectiveFrom,
                "effectiveTo":      this.rowToDelete.effectiveTo,
                "partNumber":       this.rowToDelete.partNumber,
                "hostOrganization": this.rowToDelete.hostOrganization
            };
            this.dataService.deletePartStatus(partStatusDeleteRequestDTO)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    }
                    $log.info('row deleted');
                });
        };
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
            let newRow = {};
            $log.info('onInitNewRow', e);
            e.data.businessUnit = this.userData.businessUnit;
            e.data.whoModified = this.userData.loginId;
            e.data.dateModified = new Date();
            e.component.columnOption("partNumber", "allowEditing", true);
            if (this.hostOrganizationList.length == 1) {
                e.data.hostOrganization = this.hostOrganizationList[0].name;
                e.component.columnOption("hostOrganization", "allowEditing", false);
            }

            this.newRow = e.data;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            this.newRow.isSmCreating = 'T';
            this.newRow.isSmUpdating = 'F';
            this.newRow.srPartNumberStatusPk = 0;

            this.newRow.dateModified = this.newRow.dateModified ? this.dateToFrmtDate(this.newRow.dateModified) : null;
            this.newRow.effectiveTo = this.newRow.effectiveTo ? this.dateToFrmtDate(this.newRow.effectiveTo) : null;
            this.newRow.effectiveFrom = this.newRow.effectiveFrom ? this.dateToFrmtDate(this.newRow.effectiveFrom) : null;
        };
        gridConfig['onRowUpdating'] = (e) => {
            $log.info('onRowUpdating', e);
            // $.each(e, function (index, col) {
            //     if (col.dataField === 'hostOrganization') {
            //         col.lookup = {
            //             dataSource: this.hostOrganizationList,
            //             valueExpr: 'pfCode',
            //             displayExpr: 'pfCode'
            //         }
            //     }
            // }
            // )
            e.cancel = true;
            if ((e.oldData.partNumber != e.newData.partNumber) && e.newData.partNumber) {
                let params = {
                    "partNumber":   e.newData.partNumber,
                    "businessUnit": this.domain.currentSupplier.businessUnit,
                };

                this.smPartStatusService.validatePartNumber(params).then(data =>{
                    if (data.message == "INVALID_PART_NUM") {
                        e.component.cancelEditData();
                        this.warningMessage = this.vari[0][data.message];
                        angular.element('#warningMess').modal('show');
                    } else if (data.message) {
                        e.component.cancelEditData();
                        this.warningMessage = data.message;
                        angular.element('#warningMess').modal('show');
                    } else {
                        e.cancel = false;
                        e.key.partNumber = e.newData.partNumber;
                        e.key.partDesc = data.gItemMaster.partDesc;
                        if (this.buRecord.hostOrganizationAslEnabled == 'F') {
                            e.key.hostOrganization = data.gItemMaster.hostOrganization;
                        }
                    }
                });
            } else {
                e.cancel = false;
            }
        };

        gridConfig['onRowUpdated'] = (e) => {
            $log.info('onRowUpdated', e);
            this.domain.dataEdited = true;
            this.newRow.supplierNumber = this.domain.currentSupplierNumber;
            this.newRow.siteCode = this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode;
            this.newRow.supplierStatus = e.key.supplierStatus;
            this.newRow.businessUnit = e.key.businessUnit;
            this.newRow.partNumber = e.key.partNumber;
            this.newRow.whoModified = e.key.whoModified;
            this.newRow.hostOrganization = e.key.hostOrganization;
            this.newRow.dateModified = e.key.dateModified ? this.dateToFrmtDate(e.key.dateModified) : null;
            this.newRow.effectiveTo = e.key.effectiveTo ? this.dateToFrmtDate(e.key.effectiveTo) : null;
            this.newRow.effectiveFrom = e.key.effectiveFrom ? this.dateToFrmtDate(e.key.effectiveFrom) : null;
            this.newRow.isSmUpdating = 'T';
            this.newRow.isSmCreating = 'F';
            this.newRow.srPartNumberStatusPk = e.key.srPartNumberStatusPk;
            // $log.info('onRowUpdated', e);
        };

        gridConfig['onRowInserting'] = (e) => {
            $log.info('onRowInserting', e);
            let defer = $.Deferred();
            this.validateNewRow(e, defer);
            e.cancel = defer.promise();
        };

        gridConfig['onRowInserted'] = (e) => {
            $log.info('onRowInserted', e);
            e.component.columnOption("partNumber", "allowEditing", false);
            // this.loadSMPartStatusGrid();
        };

        gridConfig['stateStoring'] = initGridStateStoring(this, this.smPartStatusGridContainer, this.smPartStatusGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smPartStatusGridContainer, this.smPartStatusGenericName, this.gridConfigList, this.vari[0]);
        return gridConfig;
    }

    validateNewRow(e, defer) {
        let rowData = e.data;
        this.warningMessage = '';
        if (rowData.partNumber) {
            let params = {
                "partNumber":   rowData.partNumber,
                "businessUnit": this.domain.currentSupplier.businessUnit,
            };
            this.smPartStatusService.validatePartNumber(params).then(data =>{
                if (data.message == "INVALID_PART_NUM") {
                    e.component.cancelEditData();
                    this.warningMessage = this.vari[0][data.message];
                    angular.element('#warningMess').modal('show');
                    defer.reject();
                } else if (data.message) {
                    e.component.cancelEditData();
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                    defer.reject();
                } else {
                    this.newRow.partNumber = e.data.partNumber;
                    this.newRow.hostOrganization = e.data.hostOrganization;
                    this.newRow.supplierStatus = e.data.supplierStatus;
                    e.cancel = false;
                    defer.resolve();
                }
            });
        } else {
            this.warningMessage = this.vari[0].PART_CERTIFICATION_BLANK_WARN;
            angular.element('#warningMess').modal('show');
            e.component.cancelEditData();
            defer.reject();
        }
    }

    // loadEffectiveDateFlags() {

    //     let codeRequestDTO = {
    //         businessUnit: this.userData.businessUnit,
    //         supplierNumber: this.domain.currentSupplierNumber
    //     }
    //     return this.dataService.getEffectiveDateFlags(codeRequestDTO)
    //         .then(data => {
    //             $log.info('Received: ', data);
    //             if (data.message) {
    //                 this.$state.go('error', { data: data.message });
    //             } else {
    //                 this.effectiveDateToFlag = data.data.effectiveToFlag;
    //                 this.effectiveDateFromFlag = data.data.effectiveFromFlag;
    //             }
    //         });
    // }

    loadGVendor() {
        let gVendorRequestDto = {
            "vnumber":      this.domain.currentSupplierNumber,
            "businessUnit": this.domain.supplierBusinessUnit
        };
        return this.dataService.getGVendor(gVendorRequestDto)
            .then(data => {
                $log.info("loadGVendor received: " + data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.srSetup = data.data.srSetup;
                }
            });
    }

    loadSupplierStatusList() {
        this.supplierStatusList = [];
        let codeRequestDTO = {
            "loginId":        this.userData.loginId,
            "businessUnit":   this.userData.businessUnit,
            "statusCodeType": 'PART',
            "appliesToPart":  'T',
            "rStatus":        'A'
        };
        this.dataService.getSupplierStatusList(codeRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.supplierStatusList = data.data.supplierStatusCodes;
                    this.supplierStatusList.sort((a, b) => (a.supplierStatus > b.supplierStatus) ? 1 : -1);
                }
            });
    }

    loadHostOrganizationList() {
        this.hostOrganizationList = [];
        let codeRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getHostOrganizationList(codeRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.buRecord = data.data.buRecord;
                    if (this.buRecord.hostOrganizationAslDefault) {
                        this.hostOrganizationList.push({ "name": this.buRecord.hostOrganizationAslDefault });
                    }
                    if (this.buRecord.hostOrganizationAslEnabled == 'T' && this.buRecord.hostOrganizationAslList) {
                        let secondary = this.buRecord.hostOrganizationAslList.split(";");
                        var new_arr = [];
                        let i = 0;
                        for (i in secondary) {
                            var temp = {};
                            temp.name = secondary[i];
                            var isExistInHostOrganizationList = this.hostOrganizationList.filter(obj=>obj.name === temp.name);
                            if (isExistInHostOrganizationList.length == 0)
                                new_arr.push(temp);
                        }
                        var temp2 = this.hostOrganizationList.concat(new_arr);
                        this.hostOrganizationList = temp2;
                        //hostOrganizationList.push({value: this.buRecord.hostOrganizationAslDefault })
                    }
                    this.hostOrganizationList.sort((a, b) => (a.name > b.name) ? 1 : -1);
                }
            });
    }

    loadSMPartStatusGrid() {
        let partStatusRequestDTO = {
            "srCategory":               this.domain.currentSupplier.srCategory,
            "businessUnit":             this.domain.currentSupplier.businessUnit,
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        let self = this;
        this.smPartStatusGridData = this.dataService.getPartStatusList(partStatusRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = self.vari[0][data.data.message];
                    if (data.data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                        this.performClickOk = this.navToAddressTab;
                    }
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smPartStatusGridData = data.data.partStatusResponseDTO;
                    this.originalGridData = angular.copy(this.smPartStatusGridData);
                    this.smDomainData.smLine = this.smPartStatusGridData;
                }
            });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    //**Get all the data to process CA and store into domain for use in another tabs*/
    getSM(rowData) {
        // return this.smPartStatusService.getSmData(rowData);
        return rowData;
    }

    createSM() {
        //Clear domain data
        this.smTypeListGridConfig = this.getSmTypeListGrid();
        this.smPartStatusService.getSmTypeList()
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    this.smTypeListGridData = data.smTypes;
                    angular.element('#SmTypeSelect').modal('show');
                    // this.domain.setCAList(this.caListGridData);
                }
            });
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
        //this.formatDate();
        //this.populateCodes();
        // this.assingViewDataSources(this.generalView, this.subTierSupplierView, this.causeDescriptionView, this.correctiveActionDescView, this.preventiveActionDescView, this.rootCauseView, this.permanentView, this.adminDrawerView);
    }

    saveData() {
        var dataGrid = getGridInstance(this.smPartStatusGridContainer);
        this.gridInstance.saveEditData();

        // let index = this.smDomainData.smLine.length - 1;

        this.massUpdateRecords = [];
        for ( let i = 0 ; i < this.smPartStatusGridData.length; i++ ) {
            var row = this.smPartStatusGridData[i];
            if ( !this.originalGridData.some(function(orig) {
                return angular.equals(orig, row);
            }) ) {
                if (!this.validateRequiredFields(row)) {
                    return;
                }
                var massUpdateRecord =
                    {
                        "supplierNumber":       this.domain.currentSupplierNumber,
                        "siteCode":             this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                        "supplierStatus":       row.supplierStatus,
                        "businessUnit":         row.businessUnit,
                        "partNumber":           row.partNumber,
                        "whoModified":          "",
                        "hostOrganization":     row.hostOrganization,
                        "dateModified":         null,
                        "effectiveTo":          row.effectiveTo ? this.dateToFrmtDate(row.effectiveTo) : null,
                        "effectiveFrom":        row.effectiveFrom ? this.dateToFrmtDate(row.effectiveFrom) : null,
                        "isSmUpdating":         row.srPartNumberStatusPk == 0 ? 'F' : 'T',
                        "isSmCreating":         row.srPartNumberStatusPk == 0 ? 'T' : 'F',
                        "srPartNumberStatusPk": (row.srPartNumberStatusPk && row.srPartNumberStatusPk != 0) ? row.srPartNumberStatusPk : 0,
                        "usesSubTierSuppliers": row.usesSubTierSuppliers
                    };
                this.massUpdateRecords.push(massUpdateRecord);
            }
        }

        if ( this.massUpdateRecords.length > 0 ) {
            var params =
                {
                    "partStatusRecords":       this.massUpdateRecords,
                    "businessUnit":            this.userData.businessUnit,
                    "masterBusinessUnit":      this.userData.masterBusinessUnit,
                    "activateOutboundRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                    "loginId":                 this.userData.loginId
                };
            this.dataService.processPartStatusMassUpdate(params).then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = this.buildFailureMsg(data.data.partStatusSaveResponseDTOList);
                    angular.element('#warningMess').modal('show');
                } else {
                    this.domain.dataEdited = false;
                }
                this.loadSMPartStatusGrid();
            });
        }
    }

    clickDelete() {
        $log.info('clickDelete getSelectedRowKeys', this.gridInstance.getSelectedRowKeys());
        let rowKeys = this.gridInstance.getSelectedRowKeys();

        let self = this;
        // angular.forEach(rowKeys, (row, key) => {
        //     $log.info('clickDelete row', row);
        //     let rIndex = gridGetRowIndexByKey(self.smPartStatusGridContainer, row);
        //     gridDeleteRow(self.smPartStatusGridContainer, rIndex);
        // });

        if (rowKeys.length > 0) {
            let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then(response => {
                    if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        angular.forEach(rowKeys, (row, key) => {
                            $log.info('clickDelete row', row);
                            let index = self.smPartStatusGridData.indexOf(row);
                            self.smPartStatusGridData.splice(index, 1);
                            self.deleteRow(row);
                        });
                    }
                });
        }
    }

    deleteRow(row) {
        let partStatusDeleteRequestDTO = {
            "businessUnit":     this.userData.businessUnit,
            "siteCode":         row.siteCode,
            "supplierNumber":   row.supplierNumber,
            "supplierStatus":   row.supplierStatus,
            "effectiveFrom":    row.effectiveFrom,
            "effectiveTo":      row.effectiveTo,
            "partNumber":       row.partNumber,
            "hostOrganization": row.hostOrganization
        };
        this.dataService.deletePartStatus(partStatusDeleteRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                $log.info('row deleted');
            });
    }

    validateRequiredFields(smRecord) {
        if (smRecord.partNumber === undefined) {
            this.warningMessage = this.vari[0]['PART_CERTIFICATION_BLANK_WARN'];
            angular.element('#warningMess').modal('show');
            return false;
        }
        if (smRecord.supplierStatus === undefined) {
            this.warningMessage = this.vari[0]['SUPPLIER_STATUS_BLANK_WARN'];
            angular.element('#warningMess').modal('show');
            return false;
        }
        if (this.buRecord && this.buRecord.hostOrganizationAslEnabled == 'T' && !smRecord.hostOrganization) {
            this.warningMessage = this.vari[0]['HOST_ORGANIZATION_BLANK_WARN'];
            angular.element('#warningMess').modal('show');
            return false;
        }

        return true;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmPartStatusViewOnly = true;
        this.gridCanEdit = false;
    }

    buildFailureMsg(list) {
        let textList = "";
        for ( let i = 0; i < list.length; i++ ) {
            if ( !list[i].isSuccess ) {
                textList = textList ? textList + ', ' + list[i].smRecord.partNumber : list[i].smRecord.partNumber;
            }
        }
        let message = this.vari[0].SAVE_FAILED_FOR.replace("%1%", textList);
        return message;
    }

    massUpdatePopup(isMassInsert) {
        //
        var dataGrid = getGridInstance(this.smPartStatusGridContainer);
        var keys = dataGrid.getSelectedRowKeys();
        if (keys.length > 1) {
            angular.element('#massUpdate').modal('show');
        } else {
            this.warningMessage = this.vari[0].MULTIPLE_REQUIRED;
            angular.element('#warningMess').modal('show');
        }
    }

    massUpdate() {
        // TODO update rows values
        this.massUpdateRecords = [];
        if ( this.multiStatus ) {
            var dataGrid = getGridInstance(this.smPartStatusGridContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length > 0) {
                for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                    $log.info("supplierStatus: " + keys[dataIndex].supplierStatus);
                    keys[dataIndex].supplierStatus = this.multiStatus;
                }
            }
            // save records
            this.processMassUpdate();
            this.multipleSelection = false;
            this.toggleSelection();
        }
    }

    processMassUpdate() {
        this.massUpdateRecords = [];
        var dataGrid = getGridInstance(this.gridContainer);
        var keys = this.gridInstance.getSelectedRowKeys();
        if (keys.length > 0) {
            for (var dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                var massUpdateRecord =
                    {
                        "supplierNumber":       keys[dataIndex].supplierNumber,
                        "siteCode":             keys[dataIndex].siteCode,
                        "supplierStatus":       keys[dataIndex].supplierStatus,
                        "businessUnit":         keys[dataIndex].businessUnit,
                        "partNumber":           keys[dataIndex].partNumber,
                        "whoModified":          "",
                        "hostOrganization":     keys[dataIndex].hostOrganization,
                        "dateModified":         null,
                        "effectiveTo":          keys[dataIndex].effectiveTo ? this.dateToFrmtDate(keys[dataIndex].effectiveTo) : null,
                        "effectiveFrom":        keys[dataIndex].effectiveFrom ? this.dateToFrmtDate(keys[dataIndex].effectiveFrom) : null,
                        "isSmUpdating":         'T',
                        "isSmCreating":         'F',
                        "srPartNumberStatusPk": keys[dataIndex].srPartNumberStatusPk && keys[dataIndex].srPartNumberStatusPk != 0 ? keys[dataIndex].srPartNumberStatusPk : 0
                    };
                this.massUpdateRecords.push(massUpdateRecord);
            }

            var params =
                {
                    "partStatusRecords":       this.massUpdateRecords,
                    "businessUnit":            this.userData.businessUnit,
                    "masterBusinessUnit":      this.userData.masterBusinessUnit,
                    "activateOutboundRouting": this.userData.businessUnitObj.activateOutboundPoRouting,
                    "loginId":                 this.userData.loginId
                };
            this.dataService.processPartStatusMassUpdate(params).then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.warningMessage = this.buildFailureMsg(data.data.partStatusSaveResponseDTOList);
                    angular.element('#warningMess').modal('show');
                }
                this.loadSMPartStatusGrid();
            });
        }
        angular.element('#massUpdate').modal('hide');
    }

    clickCancel() {
        this.smPartStatusGridData = angular.copy(this.originalGridData);
    }

    toggleSelection() {
        if (this.multipleSelection) {
            getGridInstance(this.smPartStatusGridContainer).option('selection.mode', 'multiple');
        } else {
            getGridInstance(this.smPartStatusGridContainer).option('selection.mode', 'single');
        }
    }

    clickAdd() {
        $log.info('clickAdd');
        this.gridInstance.addRow(this.smPartStatusGridContainer);
    }

    insertRow() {
        if (this.userData.consolidatedSecurityGroup.itarAllowFindPartForm == 'T') {
            openPartNumberFindForm(this);
        } else {
            this.clickAdd();
        }
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element('#partNumberQuery').modal('hide');
        //this.domain.dataEdited = true;
        //valid
        if (selectedRows) {
            let isPartNumberExist = false;
            let duplicatePn = "";
            parentLoop: for (let j = 0;j < selectedRows.length ;j++) {
                for (let i = 0;i < this.smPartStatusGridData.length; i++) {
                    if (selectedRows[j].partNumber == this.smPartStatusGridData[i].partNumber) {
                        isPartNumberExist = true;
                        duplicatePn = selectedRows[j].partNumber;
                        break parentLoop;
                    }
                }
            }

            if (isPartNumberExist) {
                this.warningMessage = "A duplicate Part Number already exist in the database. Please re-enter.";
                angular.element('#warningMess').modal('show');
            } else {
                // save grid data
                for (let i = 0;i < selectedRows.length;i++) {
                    let element = {
                        "supplierNumber":   this.domain.currentSupplierNumber,
                        "siteCode":         this.userData.businessUnitObj.activateSupplierBySiteCode == 'T' ? this.domain.getCurrentSiteCode() : this.userData.businessUnitObj.defaultSiteCode,
                        "partNumber":       selectedRows[i].partNumber,
                        "partDesc":         selectedRows[i].partDesc,
                        "commRefNum":       selectedRows[i].commRefNum,
                        "hostOrganization": this.hostOrganizationList.length == 0 ? selectedRows[i].hostOrganization : null,
                        "whoModified":      this.userData.loginId,
                        "dateModified":     null,
                        "businessUnit":     this.userData.businessUnit,
                    };
                    if (this.hostOrganizationList.length == 1) {
                        element.hostOrganization = this.hostOrganizationList[0].name;
                    }
                    this.smPartStatusGridData.push(element);
                }

                this.domain.dataEdited = true;
            }
        }
    }

    drilldownRevisedBy(index) {
        let datagrid = getGridInstance(this.smPartStatusGridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.whoModified, this.vari[0].REVISED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }
}

export default SmPartStatusController;
