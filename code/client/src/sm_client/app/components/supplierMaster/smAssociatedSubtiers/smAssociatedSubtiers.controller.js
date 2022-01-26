// LINT_TAG 6616A58B4BAA03C62CF57D51E21B9229D2E38480BBCFF304466BE1B171B43488
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import ComponentController from '../../components.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class SmAssociatedSubtiersController extends SupplierMasterController {
    constructor(smAssociatedSubtiersService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smAssociatedSubtiers', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        this.name = "smAssociatedSubtiers";
        this.state = $state;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.stateName = $state.current.name;
        this.smAssociatedSubtiersService = smAssociatedSubtiersService;
        this.smAssociatedSubtiersGridContainer = 'smAssociatedSubtiersGridContainer';
        this.smAssociatedSubtiersGenericName = this.enums.SUPPLIER_MASTER_SUBTIERS_GENERIC_NAME;
        this.scope = {};
        this.smLineItem = {};
        this.currentIndex = 0;
        this.smDomainData =  {};
        this.smDomainData.smLine =  {};
        this.smAssociatedSubtiersGridData = [];
        this.gridCanEdit = false;
        this.currentSiteCode = this.domain.currentSiteCode ? this.domain.currentSiteCode : this.userData.businessUnitObj.defaultSiteCode;

        let self = this;
        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        if (!this.domain.accessMap.tsSubtierlist7) {
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.tsSubtierlist7 == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        if (this.domain.isAuthorizedAccess) {
            this.validateUnAuthorizedAccess("SRtsSubtierlist7");
        }
        this.isSmAssocSubViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit || !this.currentSiteCode);
        this.smAssociatedSubtiersgridCanEdit = !this.isSmAssocSubViewOnly;

        this.subtAdd = true;
        this.subtDel = false;
        this.subtSave = false;
        this.subtCancel = false;
        this.checkPrerequisites();

        if (this.vari) {
            this.smAssociatedSubtiersGridConfig = this.getListGridConfig(this.vari);
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smAssociatedSubtiersGridConfig = self.getListGridConfig(self.vari);
            });
        }

        this.loadSMAssociatedSubtiersGrid();
        this.applyMenuItemAccess();

        this.smDomainData.smLine =  this.smAssociatedSubtiersGridData;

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
                self.isSmAssocSubViewOnly = (!self.userCanEdit || !self.domain.currentSiteCode);
                if ( self.isSmAssocSubViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.smAssociatedSubtiersgridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }

            self.loadSMAssociatedSubtiersGrid();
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
                self.isSmAssocSubViewOnly = (!self.userCanEdit || !self.domain.currentSiteCode);
                if ( self.isSmAssocSubViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.smAssociatedSubtiersgridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }

            self.loadSMAssociatedSubtiersGrid();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.clickSave();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.cancelSubtierClick();
        });
    }

    getListGridConfig(vari) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smAssociatedSubtiersService.getListGridColumns(this.vari[0]);
        gridConfig['selection'] =  { "mode": 'single' };
        gridConfig['editing'] =  { "mode": 'row', "editEnabled": false };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridCanEdit',
            'editing.allowDeleting': 'vm.gridCanEdit',
            'editing.allowAdding':   'vm.gridCanEdit'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
            this.gridInstance = e.component;
            e.component.selectRowsByIndexes(0);
            var keys = this.gridInstance.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
                this.smRowData = e.component.getSelectedRowsData(0)[0];
                if (this.smRowData) {
                    let rowData = this.smRowData;
                    super.setHeaderInfo(rowData.revision, rowData.smStatus, rowData.whoModified, rowData.dateModified, rowData.smWhoResp, rowData.businessUnit, rowData.smnumber);
                }
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                this.currentIndex = this.smAssociatedSubtiersGridData.indexOf(e.selectedRowsData[0]);
                if ( e.selectedRowsData[0].tier == 1 ) {
                    self.subtDel = true;
                } else {
                    self.subtDel = false;
                }
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smAssociatedSubtiersGridContainer, this.smAssociatedSubtiersGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smAssociatedSubtiersGridContainer, this.smAssociatedSubtiersGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    loadSMAssociatedSubtiersGrid() {
        let associatedSubtiersRequestDTO = {
            "businessUnit":   this.domain.supplierBusinessUnit,
            "supplierNumber": this.domain.currentSupplierNumber,
            "siteCode":       this.currentSiteCode
        };
        this.smAssociatedSubtiersGridData = this.dataService.getSupplierSubtiersList(associatedSubtiersRequestDTO)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.smAssociatedSubtiersGridData = data.data.subtiers;
                    if (this.isSmAssocSubViewOnly) {
                        this.setScreenViewOnly();
                    }
                }
            });
    }

    clickAdd() {
        $log.info('clickAdd');
        // this.shadowGrid = this.smAssociatedSubtiersGridData;
        // this.gridInstance.addRow(this.smAssociatedSubtiersGridContainer);
        // this.subtAdd = false;
        // this.subtDel = false;
        // this.subtSave = true;
        // this.subtCancel = true;

        openSupplierFindForm(this);
        angular.element('#supplierQuery').modal('show');
    }

    supplierFindFormGridClickOK(data) {
        let supplierRowData = {
            "businessUnit":   data.businessUnit,
            "parentNumber":   data.parentVNumber,
            "srCategory":     data.srCategory,
            "supplierNumber": data.supplierNumber,
            "supplierStatus": data.supplierStatus,
            "supplierName":   data.vName,
            "subTierType":    data.subtierType,
            "supplierType":   data.vType
        };
        this.smAssociatedSubtiersGridData.unshift(supplierRowData);

        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);

        this.subtAdd = false;
        this.subtDel = false;
        this.subtSave = true;
        this.subtCancel = true;
        this.clickSave();
    }

    validateSupplierAndGetSiteCodes() {

    }

    cancelSubtierClick() {
        this.$state.reload();
    }

    clickDelete(deleteConfirmed) {
        if (deleteConfirmed) {
            angular.element('#confirmMess').modal('hide');
        }
        var self = this;
        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
        var rdata = dataGrid.getSelectedRowsData();
        $log.info('rdata length: ' + rdata.length);
        if (rdata.length == 1) {
            // Check that tier == 1, if not error
            var tier = rdata[0].tier;
            if ( tier > 1 ) {
                this.warningMessage = this.vari[0].SUBTIER_LEVEL_FAILURE;
                angular.element('#warningMess').modal('show');
                return;
            }
            // Confirm the delete
            if (!deleteConfirmed) {
                this.confirmMessage =  this.vari[0].SUBTIER_DELETE_WARN;
                angular.element('#confirmMess').modal('show');
                $log.info("deleteConfirmed: " + this.confirmMessage);
                return;
            }
            // build params
            let delNum = rdata[0].supplierNumber;
            let SubtierSupplierDeleteDTO = {
                "supplierNumber":   this.domain.currentSupplierNumber,
                "businessUnit":     this.userData.businessUnit,
                "siteCode":         this.currentSiteCode,
                "delSubtierNumber": delNum
            };
            // make call to delete the subtier relationship
            // this.smAssociatedSubtiersGridData =
            this.dataService.delSupplierSubtier(SubtierSupplierDeleteDTO)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.data.message) {
                        let tmp = data.data.message;
                        $log.info('message: ' + tmp);
                        this.warningMessage = this.vari[0][tmp];
                        if ( !this.warningMessage ) {
                            this.warningMessage = tmp;
                        }
                        angular.element('#warningMess').modal('show');
                        return;
                    } else {
                        this.smAssociatedSubtiersGridData = data.data.subtiers;
                    }
                });
            this.subtAdd = true;
            this.subtDel = false;
            this.subtSave = false;
            this.subtCancel = false;
        }
    }

    clickSave() {
        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
        $log.info('saveSubtier');
        // Validate that a supplier number was provided
        let newNum = this.smAssociatedSubtiersGridData.length > 0 ? this.smAssociatedSubtiersGridData[0].supplierNumber : null;
        // var newNum = dataGrid.cellValue(0, "supplierNumber");
        if ( !newNum ) {
            this.warningMessage = this.vari[0].SUPPLIER_NUMBER_REQUIRED;
            angular.element('#warningMess').modal('show');
            $log.info('warn: ', this.warningMessage);
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = true;
            this.subtCancel = true;
            return;
        }
        if ( !this.currentSiteCode ) {
            this.warningMessage = this.vari[0].SUBTIER_PRIMARY_SITE;
            angular.element('#warningMess').modal('show');
            dataGrid.cancelEditData();
            this.subtAdd = false;
            this.subtDel = false;
            this.subtSave = false;
            this.subtCancel = false;
            return;
        }

        let tierNumber = this.smAssociatedSubtiersGridData.length > 0 ? this.smAssociatedSubtiersGridData[0].tier : null;
        if ( tierNumber ) {
            return;
        }

        // build dto for create request
        let SubtierSupplierAddDTO = {
            "supplierNumber":   this.domain.currentSupplierNumber,
            "businessUnit":     this.userData.businessUnit,
            "siteCode":         this.currentSiteCode,
            "newSubtierNumber": newNum
        };
        // call to create
        //this.smAssociatedSubtiersGridData =
        this.dataService.addSupplierSubtier(SubtierSupplierAddDTO)
            .then(data => {
                $log.info('Received: ', data);
                if ( data.data.message ) {
                    // this.$state.go('error', { data: data.message });
                    let tmp = data.data.message;
                    $log.info('message: ' + tmp);
                    this.warningMessage = this.vari[0][tmp];
                    if ( !this.warningMessage ) {
                        this.warningMessage = tmp;
                        dataGrid.cancelEditData();
                        this.subtAdd = true;
                        this.subtDel = false;
                        this.subtSave = false;
                        this.subtCancel = false;
                    } else {
                        this.subtAdd = false;
                        this.subtDel = false;
                        this.subtSave = true;
                        this.subtCancel = true;
                    }
                    angular.element('#warningMess').modal('show');
                    return;
                } else {
                    dataGrid.cancelEditData();
                    this.smAssociatedSubtiersGridData = data.data.subtiers;
                    this.domain.dataEdited = false;
                }
            });
        this.subtAdd = true;
        this.subtDel = false;
        this.subtSave = false;
        this.subtCancel = false;
    }

    clickCancel() {
        var dataGrid = getGridInstance(this.smAssociatedSubtiersGridContainer);
        $log.info('cancelAddSubtier');
        dataGrid.cancelEditData();
        this.subtAdd = true;
        this.subtDel = true;
        this.subtSave = false;
        this.subtCancel = false;
    }

    setDomainData(result) {
        this.smRecords = result;
    }

    getDomainData() {
        return this.smRecords;
    }

    checkPrerequisites() {
        if (angular.isObject(this.currentSiteCode)) {
            this.subtAdd = true;
            this.$state.go('error', { "data": "SITE_CODE not set" });
            angular.element('#warnMess').modal('show');
        }
        if (angular.isObject(this.domain.currentSupplierNumber)) {
            this.$state.go('error', { "data": "SUPPLIER not set" });
            angular.element('#warnMess').modal('show');
        }
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.domain.accessMap.tsSubtierlist7 == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmAssocSubViewOnly = true;
        this.smAssociatedSubtiersgridCanEdit = false;
    }

    clickHideWarning() {
        angular.element('#warningMess').modal('hide');
    }

    clickDeleteConfirm() {
        this.deleteConfirmed = true;
        angular.element('#confirmMess').modal('hide');
    }
}

export default SmAssociatedSubtiersController;
