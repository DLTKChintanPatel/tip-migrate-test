// LINT_TAG 96E5190860FC0FE408D9D30BB88271429981BFFE1F1AD04E6646BAB6DCC2FF54
'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from '../../grid/grid.controller';
import { openCorrectiveActionFindForm } from '../../common/correctiveActionFindForm/correctiveActionFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';

class SupplierRecoveryController extends SupplierManagementController {
    constructor(supplierRecoveryService, dataService, $state, suppliermanagementdomain, suppliermasterdomain, $stateParams, $q, $scope, $compile, $location, $timeout, messageDialogBoxService) {
        super('supplierRecovery', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.domain = suppliermanagementdomain;
        this.supplierMasterDomain = suppliermasterdomain;
        this.currentState = $state.current.name;
        this.dataService = dataService;
        this.parent = SupplierManagementController;
        this.supplierRecoveryService = supplierRecoveryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.vari = this.dataService.returnLanguage();
        this.supplier = "";
        this.canumber = "";
        this.refNumber = "";
        this.docTypes = "";
        this.sqmData = [];
        this.lineRemarks = "";
        this.availableDocTypes = [];
        this.gridListContainer = this.enums.SUPPLIER_RECOVERY_GRID_CONTAINER;
        this.gridListGenericName = this.enums.SUPPLIER_RECOVERY_GRID_GENERIC_NAME;
        this.$scope = $scope;
        this.$compile = $compile;
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.caNumberMRUValues = this.dataService.getMRUList("caNumberMRU");
        this.initializeGridData();
        this.activate();

        if (this.vari) {
            this.gridListConfig = this.getListGridConfigs(this);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.gridListConfig = self.getListGridConfigs(self);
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
            "viewingDoc":          false,
            "isNotLegacy":         true
        };

        super.setupAttachBars(this.specificRemarksAttachSettings);
    }

    activate() {
        this.firstLoad = true;
        this.createMapSource();
    }

    initializeGridData() {
        this.originalGridData = [];
        this.gridSettings = {};
        this.mapSourceGridData = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.originalGridData.slice(),
            "paginate": false
        });
        this.mapSourceGridData = this.mapSource.store()._array.slice();
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.currentRecordIndex);
        });
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig['columns'] = this.supplierRecoveryService.getGridColumns(this.vari[0], this.$scope, this.$compile);
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.gridSettings.selectedRowKeys = [];
                    e.component.state(self.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.currentSelectedRecord == null) {
                        self.currentSelectedRecord = self.mapSourceGridData[0];
                    }
                    self.currentRecordIndex = self.mapSourceGridData.indexOf(self.currentSelectedRecord);
                    if (self.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.mapSourceGridData = self.mapSource.store()._array.slice();
                    if (self.filter || self.sortOptions) {
                        self.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.mapSourceGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.currentSelectedRecord = e.selectedRowsData[0];
                self.currentRecordIndex = self.mapSourceGridData.indexOf(e.selectedRowsData[0]);
                this.getItemSpecificRemarks(e.selectedRowsData[0].itemMtsn);
                this.specificRemarksAttachSettings.attachmentGrp = e.selectedRowsData[0].itemAttachmentGrp;
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.currentSelectedRecord = e.data;
                self.currentRecordIndex = self.mapSourceGridData.indexOf(e.data);
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.currentRecordIndex = this.mapSourceGridData.indexOf(this.currentSelectedRecord);
        if (this.currentRecordIndex == -1) {
            if (this.mapSourceGridData.length > 0) {
                this.currentRecordIndex = 0;
                this.currentSelectedRecord = this.mapSourceGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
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
            this.dataService.addMRUEntry('supplierMRU', this.supplier);
        }
        if (this.canumber.length > 0) {
            params.caNumberList = [ this.canumber ];
            this.dataService.addMRUEntry('caNumberMRU', this.canumber);
        }
        if (this.refNumber.length > 0) {
            params.referenceDocumentList = [ this.refNumber ];
        }
        if (this.docTypes.length > 0) {
            params.docTypeList = [ this.docTypes ];
        }

        this.supplierRecoveryService.getSQMData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                    this.$state.go('error', { "data": data.message });
                } else {
                    this.sqmData = data.supplierRecovery;
                    this.originalGridData = data.supplierRecovery;
                    this.currentRecordIndex = -1;
                    this.currentSelectedRecord = null;
                    this.gridSettings = {};
                    this.activate();
                }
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
        this.supplierRecoveryService.getSQMData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { "data": data.message });
                }
                this.sqmData = data.supplierRecovery;
                this.originalGridData = data.supplierRecovery;
                this.currentRecordIndex = -1;
                this.currentSelectedRecord = null;
                this.gridSettings = {};
                this.activate();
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

    prevRecord() {
        this.currentRecordIndex--;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    nextRecord() {
        this.currentRecordIndex++;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    firstRecord() {
        this.currentRecordIndex = 0;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    lastRecord() {
        this.currentRecordIndex = this.mapSourceGridData.length - 1;
        this.setRecord(this.mapSourceGridData[this.currentRecordIndex]);
    }

    setRecord(record) {
        this.currentSelectedRecord = record;
        this.updateGridRow();
    }

    allowPrev () {
        return this.mapSourceGridData && this.currentRecordIndex > 0;
    }

    allowNext () {
        return this.mapSourceGridData && this.currentRecordIndex < this.mapSourceGridData.length - 1;
    }

    drilldownEnteredBy(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.enteredBy, this.vari[0].ENTERED_BY, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
            });
        }
    }

    drilldownProcessedBy(index) {
        let datagrid = getGridInstance(this.gridListContainer);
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
