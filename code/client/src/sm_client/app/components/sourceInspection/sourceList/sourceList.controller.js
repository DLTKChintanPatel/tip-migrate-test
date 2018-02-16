'use strict';
import $log from 'hlog';
import SourceInspectionController from '../sourceInspection.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, getToolBarConfig, initGridStateStoring, getQueryConfig } from '../../grid/grid.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openPoNumberFindForm } from '../../common/poNumberFindForm/poNumberFindForm.controller';

class SourceListController extends SourceInspectionController {
    constructor(sourceListService, dataService, $state, sourceinspectiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sourceList', dataService, sourceinspectiondomain, $state, $stateParams, $q, $scope, $timeout, $location);

        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sourceListService = sourceListService;
        this.sourceListGridContainer = 'sourceListGridContainer';
        this.internalUser = (this.userData.restrictSupplier == null ? true : false);
        this.currentPageNumber = 0;
        this.samePage = true;
        this.queryButton = false;
        this.disPartTraceBySerialNumber = false;
        this.sourceListGenericName = this.enums.SOURCE_INSPECTION_LIST_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        this.defaultContacts = [];
        this.mapSource = new DevExpress.data.DataSource({
            store: this.siListGridData,
            paginate: false
        });
        if (this.vari) {
            //    $log.info("this.vari", this.vari );
            this.sourceListGridConfig = this.listGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.sourceListGridConfig = self.listGridConfig(self.vari);
            });
        }
        this.sourceListgridCanEdit = this.gridCanEdit;
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.releaseNum = 0;
        this.siScheduleDate = null;
        this.supplier = null;
        this.siteCode = null;
        this.siPoPartRevision = null;
        this.inspQty = null;
        this.internalContact = null;
        this.Gmanufacturer = [];
        this.InspQtyError = false;
        this.minusQty = false;
        this.results = null;
        this.siListGridData = [];
        if (this.domain.getSIAuth()) {
            this.siUserAuth = this.domain.getSIAuth();
        }

        this.queryArg = {
            queryType: 'SI',
            accessName: '',
            useDefault: false,
            loadFunction: this.loadSIListGrid,
            autoLoad: true,
            ctx: this
        };

        if (this.internalUser && this.userData.suppliers.length == 0) {
            this.queryArg.autoLoad = false;
        }

        this.lang = this.vari[0];

        var self = this;
        //this.loadSIListGrid();
        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('SI_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    listGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.sourceListService.getListGridColumns(this.vari[0]);
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['paging'] = {
            pageSize: 10,
            pageIndex: 0
        }
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
            'editing.allowUpdating': false,
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
        }
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);

            let defer = this.getSiIdentification(e.data, true);
            defer.then(data => {
                $log.info('Received Selected Row Data: ', data);
                if (!data.message || data.messageType === 'INFO') {
                    this.domain.currentSiRecordIndex = this.domain.currentGridResults.indexOf(e.data);
                    this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentSiRecordIndex];
                    this.domain.setDomainData(data);
                    this.siResultData = data;
                    this.changeSelectedRow();
                    this.domain.setResultData(this.siResultData);
                    super.setHeaderInfo(this.siResultData.riRecord, this.parentScope);
                    this.navigateBasedOnStatus(e.data, this.fromState);
                }
            });
        }
        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }
        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            var dataGrid = getGridInstance(self.sourceListGridContainer);
            let filter = dataGrid.getCombinedFilter();
            $log.info('filter', filter);
            let sortOptions = dataGrid.getDataSource().sort();

            var lastSelectedRow = self.domain.getSelectedListRow();
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && lastSelectedRow == null) {
                e.component.selectRowsByIndexes(0);
                self.siRowData = e.component.getSelectedRowsData(0)[0];
                self.domain.setSelectedListRow(self.ncRowData);
                if (self.siRowData) {
                    let defer = self.getSiIdentification(self.siRowData, false);
                    defer.then(data => {
                        $log.info('Received Selected Row Data: ', data);
                        if (!data.message || data.messageType === 'INFO') {
                            self.domain.setDomainData(data);
                            self.siResultData = data;
                            self.domain.setResultData(self.siResultData);
                            super.setHeaderInfo(self.siResultData.riRecord, self.parentScope);
                        }
                    });
                }
            } else if (lastSelectedRow) {
                let idx = e.component.getRowIndexByKey(lastSelectedRow);
                e.component.selectRowsByIndexes(idx);
                super.setHeaderInfo(lastSelectedRow, self.parentScope);

            }

            self.mapSource.filter(filter ? filter : null);
            self.mapSource.sort(sortOptions ? sortOptions : null);

            self.domain.setCurrentGridResults(self.mapSource.store()._array);

            let self_ = this;
            if (filter || sortOptions) {
                self_.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);
                        self_.domain.setCurrentGridResults(items);
                        if (this.samePage) {
                            self_.domain.currentSiRecordIndex = 0;
                            self_.setRecord((self.domain.getCurrentGridResults()[self_.domain.currentSiRecordIndex]), self.parentScope);
                            self_.changeSelectedRow();
                        }
                    });
            }
        }

        gridConfig['stateStoring'] = initGridStateStoring(this, this.sourceListGridContainer, this.sourceListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, this, this.sourceListGridContainer, this.sourceListGenericName, this.gridConfigList, this.vari[0], this.queryButton);
            if (!self.internalUser) {
                let mr = {
                    location: "after",
                    widget: "dxButton",
                    options: {
                        hint: self.vari[0].REFRESH,
                        icon: "refresh",
                        onClick: function (e) {
                            self.refreshData();
                        }
                    }
                };
                e.toolbarOptions.items.push(mr);
            }
        }
        // if(this.internalUser){
        //     gridConfig['onToolbarPreparing'] = (e) => getQueryConfig(e, this, this.vari[0]);
        // }
        return gridConfig;
    }


    loadSIListGrid(params) {
        this.domain.currentSiRecordIndex = 0;
        this.domain.lastQuery = params;
        this.dataService.querySIList(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.data.message) {
                    this.$state.go('error', { data: data.data.message });
                }
                this.siListGridData = data.data.siRecords;
                this.riPwadmin = data.data.riPwadmin;
                this.domain.setSIAuth(this.riPwadmin);
                this.psPwadmin = data.data.psPwadmin;
                this.domain.setPsPwadmin(this.psPwadmin);
                if (this.siListGridData) {
                    this.domain.setSIList(this.siListGridData);
                }
                this.siUserAuth = this.domain.getSIAuth();
                this.mapSource = new DevExpress.data.DataSource({
                    store: this.siListGridData,
                    paginate: false
                });
                this.firstLoad = true;
                $log.info('RESULTS: ', this.siListGridData, this.riPwadmin);
            });
    }

    refreshData() {
        if (this.domain.lastQuery) {
            this.loadSIListGrid(this.domain.lastQuery);
        }
    }

    //**Get all the data to Initiate SI and store into domain for use in another tabs*/
    getSiIdentification(rowData, lockRecord) {
        if (rowData) {
            return this.sourceListService.getSiIdentificationData(rowData, lockRecord);
        }
    }

    createSI() {
        let params = {
            supplier: this.supplier
        }
        this.siConfigData = this.sourceListService.getSiConfigData(params)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.$state.go('error', { data: data.message });
                }
                else {
                    this.supplierLength = this.userData.suppliers.length;
                    if (this.supplierLength == 1) {
                        this.supplier = this.userData.suppliers[0];
                        this.updateSiteCode();
                        this.siteCode = this.siteCodeList[0];
                    }
                    this.siConfigData = data.riSetup;
                    this.domain.setSiConfig(this.siConfigData);
                    if (this.siConfigData.lockPoLineFld == "T") {
                        this.siPoLineLock = true;
                    } else {
                        this.siPoLineLock = false;
                    }
                    if (this.siConfigData.allowModPartRev == "T") {
                        this.editPartRev = true;
                    } else {
                        this.editPartRev = false;
                    }
                    if (data.gManufacturer.length > 0) {
                        if (this.siConfigData.autofillManWSup == "T") {
                            this.Gmanufacturer.push("9");
                        } else {
                            this.Gmanufacturer.push("");
                        }
                        for (var i = 0; i < data.gManufacturer.length; i++) {
                            this.Gmanufacturer.push(data.gManufacturer[i].manufacturer);
                        }
                        this.siPomfgPartNumber = this.Gmanufacturer[0];
                    }
                    if (this.siConfigData.appliesToSiMan == "F") {
                        this.disManDropDown = true;
                    }
                    this.internalContact = this.userData.loginId;

                    $log.info('RESULTS: ', this.siConfigData);
                    angular.element('#siCreate').modal('show');
                }
            });
    };

    populateFields() {
        if (!this.siPoLineLock && this.poNumber != null && this.poLineNumber != null) {
            this.populateData();
        } else if (this.siPoLineLock && this.poNumber != null) {
            this.populateData();
        }

    }
    populateData() {
        this.siConfigData = this.domain.getSiConfig();
        this.poLineReq = this.siConfigData.reqPoLineNumSi;
        let requestData = {
            supplier: this.supplier,
            siteCode: this.siteCode,
            poNumber: angular.uppercase(this.poNumber),
            poLineNumber: this.poLineNumber,
            releaseNum: this.releaseNum,
            reqPoLineNumSi: this.poLineReq
        }
        this.siPoRecord = this.sourceListService.getSIRecordData(requestData)
            .then(data => {
                $log.info('Received: ', data);
                if (data.message) {
                    this.invalidPO = true;
                    this.invalidInput = true;
                    this.siPoPartNumber = null;
                    this.siScheduleDate = null;
                    this.siPoPartRevision = null;
                    this.internalContact = null;
                    this.siPartTraceBySerialNumber = null;
                } else {
                    this.siPoRecord = data.siRecord;
                    this.domain.setPORecord(this.siPoRecord);
                    this.siPartRecord = data.siPartRecord;
                    this.domain.setPartRecord(this.siPartRecord);
                    this.setSerialization();
                    this.vendorDetail = data.vendorDetails;
                    this.domain.setVendorDetail(this.vendorDetail);
                    this.siPoPartNumber = this.siPoRecord.partNumber;
                    this.shipmentList = data.shipmentList;
                    this.createdQty = data.createdQty;
                    this.domain.setShipmentList(this.shipmentList);
                    //this.siScheduleDate = this.siPoRecord.scheduleDate;
                    this.formatDate();
                    if (this.siPoRecord.partRevision) {
                        this.siPoPartRevision = this.siPoRecord.partRevision;
                    } else {
                        this.siPoPartRevision = this.siConfigData.substPartRev;
                    }

                    this.internalContact = this.userData.loginId;
                    this.invalidInput = false;
                    this.invalidPO = false;
                    this.countAvailableQty();
                }
                $log.info('RESULTS: ', this.siPoRecord, this.siPartRecord, this.vendorDetail);
            });

    }

    setSerialization() {
        if(this.siPartRecord.traceBySerialNumber == "T"){
        switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
            case "M":
                this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
                this.disPartTraceBySerialNumber = false;
                break;
            case "P":
                this.siPartTraceBySerialNumber = "T";
                this.disPartTraceBySerialNumber = true;
                break;
        }
    }
    }

    updatePartTraceBySerialNum() {
        if (this.siPartTraceBySerialNumber == "F" && this.siPartRecord.traceBySerialNumber == "T") {
            switch (this.siConfigData.invokeTraceControl.toUpperCase()) {
                case "M":
                    this.infoMessage = this.lang.NON_SERIALIZED_WARN_MSG;
                    angular.element("#modalWarn").modal('show');
                    break;
            }
        }

    }

    setDefaultTraceBySerial(){
        this.siPartTraceBySerialNumber = this.siPartRecord.traceBySerialNumber;
    }


    getDefaultContacts() {
        this.invalidSiteCode = false;
        let params = {
            "supplier": this.supplier,
            "siteCode": this.siteCode,
            "businessUnit": this.userData.businessUnit
        }
        this.dataService.getSupplierDefaultContacts(params).then(data => {
            if (data.data.message) {
                //
            } else {
                if (data.data.contactList.length > 0) {
                    this.defaultContacts[0] = data.data.contactList[0];
                    if (data.data.contactList[1]) {
                        this.defaultContacts[1] = data.data.contactList[1];
                    }
                }
            }
        });
    }

    getInternalContact() {
        this.warningMessage = "";
        if (!this.supplier) {
            this.invalidSupplier = true;
        } else if (!this.siteCode) {
            if (this.supplierLength == 1 && this.siteCodeList.length > 0) {
                this.invalidSiteCode = true;
            }
            if (this.supplierLength > 1 && this.userData.supplierSiteCodeMap[this.supplier].length > 0) {
                this.invalidSiteCode = true;
            }
        } else {
            if (this.defaultContacts.length == 0) {
                this.warningMessage = this.lang.NO_INTERNAL_CONTACTS;
                angular.element("#modalWarn").modal('show');
            } else {
                angular.element("#reassignModel").modal('show');
            }
        }
    }

    populateInternalContact() {
        this.internalContact = this.newWhoResp;
    }

    countAvailableQty() {
        this.countPOQty();
        this.InspQtyError = false;
        this.minusQty = false;
        this.zeroQty = false;
        this.inspectionQty = this.shipmentQty;
        this.availableQty = this.inspectionQty - this.createdQty;

        if (!this.inspQty) {
            this.inspQty = this.availableQty;
        }
    }

    validateInspQty(inspQty) {
        this.countAvailableQty();
        if (this.availableQty <= 0) {
            this.zeroQty = true;
            this.inspQty = 0;
            this.invalidInput = true;
        } else if (inspQty > this.availableQty) {
            this.InspQtyError = true;
            this.invalidInput = true;
        } else if (inspQty < 0) {
            this.minusQty = true;
            this.invalidInput = true;
        }
    }

    countPOQty() {
        let poQty = [];
        for (let i = 0; i < this.shipmentList.length; i++) {
            poQty.push(this.shipmentList[i].shipmentQty);
        }
        let shipmentQty = 0;
        for (let j = 0; j < poQty.length; j++) {
            shipmentQty = shipmentQty + poQty[j];
        }
        this.shipmentQty = shipmentQty;
    }

    cancelSI() {
        this.clearModelFields();
    }

    siCreate() {
        if (this.siConfigData.appliesToSiMan == "T" && this.siConfigData.manufactrValidate == "V") {
            this.manufactureReq = true;
        } else if (!this.siPoLineLock && (this.poNumber == null || this.poLineNumber == null)) {
            this.invalidPO = true;
        }
        else if (this.siPoLineLock && this.poNumber == null) {
            this.invalidPO = true;
        } else if (this.inspQty == null) {
            this.requiredInspQty = true;
        } else {
            let params = {
                supplier: this.supplier,
                siteCode: this.siteCode,
                poNumber: angular.uppercase(this.poNumber),
                lineNumber: this.poLineNumber,
                partNumber: this.siPoPartNumber,
                dueDate: this.siScheduleDate,
                partRevision: this.siPoPartRevision,
                lotQty: this.inspQty,
                manufacturer: this.siPomfgPartNumber,
                isSerialized: this.siPartTraceBySerialNumber,
                whoResp: this.internalContact,
                releaseNum: this.releaseNum
            }
            this.siCreated = this.sourceListService.setSICreateData(params)
                .then(data => {
                    $log.info('Received: ', data);
                    if (data.message) {
                        // this.$state.go('error', { data: data.message });              
                    } else {
                        if (data.isSuccess) {
                            angular.element("#siCreate").modal('hide');
                            this.domain.setSIRecord(data);
                            this.clearModelFields();
                            this.identificationOnCreate();
                        }
                    }
                    $log.info('SI CREATE RESULTS: ', this.successCreate);
                });
        }
    }

    identificationOnCreate() {
        let siRecord = this.domain.getSIRecord();
        let reqParams = {
            risn: siRecord.risn,
            supplier: siRecord.supplier,
            lotQty: siRecord.lotQty,
            poNumber: angular.uppercase(siRecord.poNumber),
            poLine: siRecord.lineNumber,
            partNumber: siRecord.partNumber,
            manufacturer: siRecord.manufacturer,
            inspStatus: siRecord.inspStatus,
        }
        let defer = this.getSiIdentification(reqParams, true);
        defer.then(data => {
            $log.info('Received Selected Row Data: ', data);
            if (data.message) {
                this.$state.go('error', { data: data.message });
            } else {
                if (data) {
                    this.domain.setDomainData(data);
                    this.siResultData = data;
                    this.domain.setResultData(this.siResultData);
                    this.navigateToIdentificationTab(siRecord);
                }
            }
        });

    }

    setQueryParms(data) {
        return angular.merge({}, super.getUser().getUserData(), data);
    }

    clearModelFields() {
        this.supplier = null;
        this.siteCode = null;
        this.poNumber = null;
        this.poLineNumber = null;
        this.siPoPartNumber = null;
        this.siScheduleDate = null;
        this.siPoPartRevision = null;
        this.inspQty = null;
        this.siPomfgPartNumber = null,
            this.siPartTraceBySerialNumber = null;
        this.internalContact = null;
        this.InspQtyError = false;
        this.minusQty = false;
        this.zeroQty = false;
        this.Gmanufacturer = [];
        this.invalidPO = false;
        this.invalidInput = false;
        this.manufactureReq = false;
        this.requiredInspQty = false;
    }

    navigateBasedOnStatus(rowData) {
        var status = rowData.inspStatus.toLowerCase();
        switch (status) {
            case 'w':
                this.navigateToIdentificationTab(rowData);
                break;
            case 's':
                this.navigateToIdentificationTab(rowData);
                break;
            case 'c':
                this.navigateToIdentificationTab(rowData);
                break;
            default:
                $log.error("navigateBasedOnStatus: Navigation didn't occur since the status of the audit has no associated business rules for navigation");
                break;
        }
    }

    navigateToIdentificationTab(rowData) {
        var params = { auditDTO: rowData, fromState: this.fromState };
        $log.info('navigateToAuditIdentification', params);
        super.setHeaderInfo(rowData, this.parentScope);
        this.navigateToIdentification(params);
    }

    navigateToIdentification(params) {
        this.$state.go('app.sourceinspection.sourceidentification', params);
    }

    openNcSupplierFindForm() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this, this.supplier);
    }

    supplierFindFormGridClickOK(supplier) {
        //To differentiate incase of mutiple supplier fields, set a flag anf then assign the value
        this.supplier = supplier.supplierNumber;
    }

    updateSiteCode() {
        if (this.userData.restrictSupplier) {
            this.siteCodeList = [];
            this.defaultContacts = [];
            for (var i in this.userData.supplierSiteCodeMap[this.supplier]) {
                this.siteCodeList.push(this.userData.supplierSiteCodeMap[this.supplier][i]);
            }
            this.invalidSupplier = false;
        }
        else {
            this.validateSupplierAndGetSiteCodes()
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.supplier) {
            let params = {
                businessUnit: this.userData.businessUnit,
                supplier: this.supplier
            }
            this.sourceListService.validateSupplier(params).then(data => {
                this.siteCodeList = data.siteCodeList;
            })
        }

    }

    // PO Number tab

    insertPoNumber() {
        angular.element('#poNumberQuery').modal('show');
        openPoNumberFindForm(this);

    }

    poNumberFindFormGridClickOK(selectedRow) {
        angular.element('#poNumberQuery').modal('hide');
        this.poNumber = selectedRow[0].poNumber;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.sourceListGridContainer);
        dataGrid.selectRows(this.domain.selectedListRow, false);
        //dataGrid.selectRowsByIndexes(dataGrid.getRowIndexByKey(this.domain.selectedListRow));
        if (this.currentPageNumber != this.domain.currentSiRecordIndex / 10) {
            this.samePage = false;
        } else {
            this.samePage = true;
        }
        dataGrid.pageIndex(Math.floor(this.domain.currentSiRecordIndex / 10));
        this.currentPageNumber = Math.floor(this.domain.currentSiRecordIndex / 10);
    }

    /** Convert all string date into javascript object to display in UI*/
    formatDate() {
        this.siScheduleDate = this.siScheduleDate ? this.frmtDateToDate(this.siScheduleDate) : null;
    }
}

export default SourceListController;
