// LINT_TAG BEC8BC3B493B1131EF79F9FC230A566ADAAB4D24186E48D8264E4C9A04711AAD
'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class SupplierRecoveryController extends SupplierManagementController {
    constructor(supplierRecoveryService, dataService, $state, suppliermanagementdomain, suppliermasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout) {
        super('supplierRecovery', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.domain = suppliermanagementdomain;
        this.supplierMasterDomain = suppliermasterdomain;
        this.currentState = $state.current.name;
        this.dataService = dataService;
        this.parent = SupplierManagementController;
        this.supplierRecoveryService = supplierRecoveryService;
        this.vari = this.dataService.returnLanguage();
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = "";
        this.sqmData = [];
        this.lineRemarks = "";
        this.availableDocTypes = [];
        this.gridContainer = this.enums.SUPPLIER_RECOVERY_GRID_CONTAINER;
        this.supplierRecoveryListGenericName = this.enums.SUPPLIER_RECOVERY_GRID_GENERIC_NAME;
        this.$scope = $scope;
        this.$compile = $compile;

        if (this.vari) {
            this.gridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridConfig = self.listGridConfig(self.vari);
            });
        }
        this.gridcanedit = false;
        this.delimiter = this.supplierRecoveryService.getDelimiter();
        this.specificRemarksAttachSettings = {};
        this.initAttachmentBar();

        if (!this.userData.menuAccessMap.SRfrmSrSupplierRecovery3) {
            this.userCanEdit = false;
            this.warningMessage = "You are not authorized to access Supplier Recovery";
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.userData.menuAccessMap.SRfrmSrSupplierRecovery3.accessType == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        $log.info("SRfrmSrSupplierRecovery3: " + this.userData.menuAccessMap.SRfrmSrSupplierRecovery3.accessType);

        if (this.userData.restrictSupplier) {
            this.userCanEdit = false;
        }

        //If user open screen from supplier master then hide header and query fields
        if (this.currentState === "app.suppliermaster.smsupplierrecovery") {
            let self = this;
            this.isFromSupplierMaster = true;
            this.createParamsAndLoadData();
            $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
                self.createParamsAndLoadData();
            });

            $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
                self.createParamsAndLoadData();
            });
        } else {
            this.isFromSupplierMaster = false;
            var params = {
                "businessUnit": this.userData.businessUnit
            };
            this.supplierRecoveryService.getSupplierRecoveryDocumentTypeList(params).then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.availableDocTypes.push("");
                for (var i = 0; i < data.length; i++) {
                    this.availableDocTypes.push(data[i]);
                }
            });
            //
            if ( !this.userCanEdit ) {
                this.createDefaultDataLoad();
            }
        }
    }

    initAttachmentBar() {
        this.specificRemarksAttachSettings = {
            "isViewOnly":          true,
            "moduleType":          "CA",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };

        super.setupAttachBars(this.specificRemarksAttachSettings);
    }

    listGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.supplierRecoveryService.getGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            this.gridInstance = e.component;
            e.component.selectRowsByIndexes(0);
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            if (e.selectedRowsData.length) {
                this.currentIndex = this.sqmData.indexOf(e.selectedRowsData[0]);
                this.getItemSpecificRemarks(e.selectedRowsData[0].itemMtsn);
                this.specificRemarksAttachSettings.attachmentGrp = e.selectedRowsData[0].itemAttachmentGrp;
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.gridContainer, this.supplierRecoveryListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.gridContainer, this.supplierRecoveryListGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    getItemSpecificRemarks(mtsn) {
        let params = this.getParamBase();
        params.mtsn = mtsn;
        this.lineRemarks = '';
        this.supplierRecoveryService.getSpecificRemarks(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.lineRemarks = data.text;
                $log.info('RESULTS: ', this.lineRemarks);
            });
    }

    applyFilters() {
        let params = this.getParamBase();
        if (this.supplier.length > 0) {
            params.supplierList = [ this.supplier ];
        }
        if (this.canumber.length > 0) {
            params.caNumberList = [ this.canumber ];
        }
        if (this.refNumber.length > 0) {
            params.referenceDocumentList = [ this.refNumber ];
        }
        if (this.docTypes.length > 0) {
            params.docTypeList = [ this.docTypes ];
        }

        this.sqmData = this.supplierRecoveryService.getSQMData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.sqmData = data.supplierRecovery;
            });
    }

    createParamsAndLoadData() {
        let params = this.getParamBase();
        let haveSupplier = false;
        let bu = this.supplierMasterDomain.getSupplierBusinessUnit();
        $log.info("createParamsAndLoadData-bu: " + bu);
        if ( bu ) {
            params.businessUnit = bu;
        }
        let supplier = this.supplierMasterDomain.getCurrentSupplierNumber();
        $log.info("createParamsAndLoadData-supplier: " + supplier);
        let smRecord = this.supplierMasterDomain.getSmRecord();
        if ( supplier ) {
            params.supplierList = [ supplier ];
            haveSupplier = true;
        } else if (smRecord && smRecord.supplier) {
            params.supplierList = [ smRecord.supplier ];
            haveSupplier = true;
        }
        if ( haveSupplier ) {
            this.loadData(params);
        }
    }

    createDefaultDataLoad() {
        let userData = this.dataService.getUser().getUserData();
        if ( userData.suppliers ) {
            let params = this.getParamBase();
            params.supplierList =  userData.suppliers;
            this.loadData(params);
        }
    }

    loadData(params) {
        this.sqmData = this.supplierRecoveryService.getSQMData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.sqmData = data.supplierRecovery;
            });
    }

    clearFilters() {
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = "";
        //Not sure if we need to clear the grid on clearing filter
        //this.sqmData = [];
    }

    getParamBase() {
        let userData = this.dataService.getUser().getUserData();
        return {
            "loginId":               userData.loginId,
            "businessUnit":          userData.businessUnit,
            "masterBusinessUnit":    userData.masterBusinessUnit,
            "supplierList":          [],
            "caNumberList":          [],
            "referenceDocumentList": [],
            "docTypeList":           []
        };
    }

    clickPrevious() {
        $log.info('clickPrevious');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(--this.currentIndex);
    }

    clickNext() {
        $log.info('clickNext');
        if (this.currentIndex < 0 || this.currentIndex >= (this.sqmData.length - 1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(++this.currentIndex);
    }

    clickFirst() {
        $log.info('clickFirst');
        if (this.currentIndex <= 0) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(0);
    }

    clickLast() {
        $log.info('clickLast');
        if (this.currentIndex < 0 || this.currentIndex == (this.sqmData.length - 1)) {
            return;
        }
        this.gridInstance.selectRowsByIndexes(this.sqmData.length - 1);
    }

    drilldownEnteredBy(index) {
        let datagrid = getGridInstance(this.gridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.enteredBy, this.vari[0].ENTERED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownProcessedBy(index) {
        let datagrid = getGridInstance(this.gridContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.processedBy, this.vari[0].PROCESSED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 250;
        editorConfig.readOnly = 'true';
        editorConfig.bindingOptions = {
            "value":    'vm.lineRemarks',
            "readOnly": 'true',
            "disabled": 'false'
        };
        return editorConfig;
    }

    openCaNumberFindForm () {
        angular.element( '#correctiveActionQuery' ).modal( 'show' );
        openCorrectiveActionFindForm( this, 'CA', null );
    }

    correctiveActionFindFormGridClickOK ( row ) {
        if ( row && row.canumber) {
            this.canumber = row.canumber;
            angular.element( '#correctiveActionQuery' ).modal( 'hide' );
        }
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.supplier = selectedRow.supplierNumber;
    }
}

export default SupplierRecoveryController;
