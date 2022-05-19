// LINT_TAG EBC36DCFD2E10F36DDA13D849AE8DE4738F03FF3390160E95E9E425F3FE288C2
'use strict';
import $log from 'hlog';
import CodeMaintenanceController from '../codeMaintenance.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';
import { openToolTypeFindForm } from '../../common/toolTypeFindForm/toolTypeFindForm.controller';
import { openStockRoomFindForm } from '../../common/stockRoomFindForm/stockRoomFindForm.controller';
import { openWorkCenterFindForm } from '../../common/workCenterFindForm/workCenterFindForm.controller';
import { openStockRoomLocFindForm } from '../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
import { openAssetNumberFindForm } from '../../common/assetNumberFindForm/assetNumberFindForm.controller';
import { openWorkOrderFindForm } from '../../common/workOrderFindForm/workOrderFindForm.controller';
import { downloadFileFromServer } from '../../common/downloadFile/downloadFile.controller';

class gtAssetHistoryController extends CodeMaintenanceController {
    constructor(gtAssetHistoryService, dataService, $state, codemaintenancedomain, $stateParams, $q, $scope) {
        super('gtAssetHistory', dataService, codemaintenancedomain, $state, $stateParams, $q, $scope);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = codemaintenancedomain;
        this.gtAssetHistoryService = gtAssetHistoryService;
        this.record = {};
        this.vari = this.dataService.returnLanguage();
        this.userData = this.dataService.getUser().getUserData();
        // this.screenIsViewOnly = !this.userData.gtData.gtAccessMap.GTfrmGtHistInUseRpt245.accessType || this.userData.gtData.gtAccessMap.GTfrmGtHistInUseRpt245.accessType != 'E';
        this.initialization();
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        /* Initial reportType for download form selector (*.xls or *.pdf) */
        this.domain.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        this.activate();
    }

    activate() {
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.transaction = 'E';
            this.changeTransactionType();
            this.record.dateCreatedTo =  new Date();
            let fromDate = new Date();
            fromDate.setDate(fromDate.getDate() - 30);
            this.record.dateCreatedFrom = fromDate;
            this.siteCodeList = [];
        }
    }

    changeTransactionType() {
        if (this.record.transaction == "E") {
            this.record.shipperNumber = "";
            this.record.dateShipperFrom = null;
            this.record.dateShipperTo = null;
            this.record.supplier = "";
            this.record.siteCode = "";
            this.record.groupBy = false;
            this.siteCodeList = [];
            this.isEmployeeTransactionEnabled = true;
            this.isSupplierTransactionEnabled = false;
            this.isTransferTransactionEnabled = false;
        } else if (this.record.transaction == "S") {
            this.record.workCenter = "";
            this.record.factoryCode = "";
            this.record.locationCode = "";
            this.record.workOrder = "";
            this.record.project = "";
            this.record.groupBy = false;
            this.isEmployeeTransactionEnabled = false;
            this.isSupplierTransactionEnabled = true;
            this.isTransferTransactionEnabled = false;
        } else {
            this.record.workOrder = "";
            this.record.project = "";
            this.record.shipperNumber = "";
            this.record.dateShipperFrom = null;
            this.record.dateShipperTo = null;
            this.record.supplier = "";
            this.record.siteCode = "";
            this.siteCodeList = [];
            this.record.workCenter = "";
            this.record.factoryCode = "";
            this.record.locationCode = "";
            this.record.groupBy = false;
            this.isEmployeeTransactionEnabled = false;
            this.isSupplierTransactionEnabled = false;
            this.isTransferTransactionEnabled = true;
        }
    }

    initialization() {
        this.record.toolNum = "";
        this.record.location = "";
        this.record.workOrder = "";
        this.record.project = "";
        this.record.checkedInBy = "";
        this.record.checkedOutBy = "";
        this.record.shipperNumber = "";
        this.record.dateShipperFrom = null;
        this.record.dateShipperTo = null;
        this.record.factoryCode = "";
        this.record.workCenter = "";
        this.record.supplier = "";
        this.record.siteCode = "";
        this.record.locationCode = "";
        this.record.stockRoom = "";
        this.record.description = "";
        this.record.showSqlQuery = false;
    }

    triggerReport() {
        if ((this.record.dateCreatedFrom != null && this.record.dateCreatedTo == null) || (this.record.dateCreatedFrom == null && this.record.dateCreatedTo != null)) {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        } else {
            let days = 0;
            if (this.record.dateCreatedFrom != null && this.record.dateCreatedTo != null) {
                days = this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo);
            } else {
                days = -1;
            }
            let shipperDays = 0;
            if (this.record.transaction == "S") {
                if ((this.record.dateShipperFrom != null && this.record.dateShipperTo == null) || (this.record.dateShipperFrom == null && this.record.dateShipperTo != null)) {
                    shipperDays = -1;
                    this.scope.$emit("SET_WARNING_MESS", "Enter valid date of shipper range");
                    angular.element('#warningMess').modal('show');
                } else {
                    if (this.record.dateShipperFrom != null && this.record.dateShipperTo != null) {
                        shipperDays = this.validateDates(this.record.dateShipperFrom, this.record.dateShipperTo);
                    }
                }
            }
            if (days >= 0 && shipperDays >= 0) {
                if (this.record.workOrder) {
                    this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
                }
                if (this.record.workCenter) {
                    this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
                }
                if (this.record.supplier) {
                    this.dataService.addMRUEntry('supplierMRU', this.record.supplier);
                }

                this.domain.downloadReportScope = this;
                angular.element('#downloadCommentsModel').modal('show');
            } else {
                if (days < 0) {
                    this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
                    angular.element('#warningMess').modal('show');
                } else {
                    this.scope.$emit("SET_WARNING_MESS", "Enter valid date of shipper range");
                    angular.element('#warningMess').modal('show');
                }
            }
        }
    }

    downloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'gt/gtAssetHistory', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    prepParamsForReport () {
        let toNextDate = new Date(this.record.dateCreatedTo.getFullYear(), this.record.dateCreatedTo.getMonth(), this.record.dateCreatedTo.getDate());
        toNextDate.setDate(toNextDate.getDate() + 1);
        this.dateTo = toNextDate;
        let params = {
            "dateCreatedFrom": this.record.dateCreatedFrom || "",
            "dateCreatedTo":   this.record.dateCreatedTo || "",
            "toAddedDate":     this.dateTo,
            "toolNum":         this.record.toolNum || "",
            "location":        this.record.location || "",
            "workOrder":       this.record.workOrder || "",
            "project":         this.record.project || "",
            "checkedInBy":     this.record.checkedInBy.toLowerCase() || "",
            "checkedOutBy":    this.record.checkedOutBy.toLowerCase() || "",
            "shipperNumber":   this.record.shipperNumber || "",
            "dateShipperFrom": this.record.dateShipperFrom || "",
            "dateShipperTo":   this.record.dateShipperTo || "",
            "factoryCode":     this.record.factoryCode || "",
            "workCenter":      this.record.workCenter || "",
            "supplier":        this.record.supplier || "",
            "siteCode":        this.record.siteCode || "",
            "locationCode":    this.record.locationCode || "",
            "gtype":           this.record.gtype || "",
            "stockRoom":       this.record.stockRoom || "",
            "transaction":     this.record.transaction,
            "groupBy":         this.record.groupBy,
            "businessUnit":    this.userData.businessUnit,
            "description":     this.record.description,
            "showSqlQuery":    this.record.showSqlQuery,
            "isReportTypePDF": this.domain.reportType.value == "PDF"
        };

        return params;
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (!this.isEmployeeTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.supplier = selectedRow.supplierNumber;
        }
    }

    validateSupplierAndGetSiteCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        let self = this;
        this.dataService.getSupplierName(params).then(data => {
            $log.info("getSupplierName result: ", data);
            self.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
            if (self.siteCodeList) {
                self.siteCodeList.sort();
                if (!this.isEmployeeTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
                    this.record.siteCode = '';
                }
            }
        });
    }

    openLocationCodeFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "GT";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.project = selectedRow[0].project;
            this.record.contract = selectedRow[0].contract;
            this.record.priorityRating = selectedRow[0].priorityRating;
        }
    }

    openAssignedToFindFormIn(isCheckedIn) {
        angular.element('#loginIdQuery').modal('show');
        this.isCheckedInEmployee = isCheckedIn;
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (!this.screenIsViewOnly) {
            if (this.isCheckedInEmployee == true) {
                this.record.checkedInBy = data[0].loginId;
            } else {
                this.record.checkedOutBy = data[0].loginId;
            }
        }
    }
    openAssetTypeFindForm() {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'show' );
        openToolTypeFindForm(this);
    }

    toolTypeFindFormGridClickOK(row) {
        angular.element( '#toolTypeFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.gtype = row[0].gtype;
            }
        }
    }

    openStockRoomForm() {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'show' );
        openStockRoomFindForm(this);
    }

    stockRoomFindFormGridClickOK(row) {
        angular.element( '#stockRoomFindFormQuery' ).modal( 'hide' );
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.stockRoom = row[0].stockRoom;
            }
        }
    }

    openWorkCenterFindForm() {
        angular.element( '#workCenterFormQuery' ).modal( 'show' );
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(row) {
        angular.element( '#workCenterFormQuery' ).modal( 'hide' );
        if (row && row.length > 0 && !this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.workCenter = row[0].workCenter;
        }
    }

    openWorkOrderFindForm () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this );
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.workOrder = selectedRow.workOrder;
        }
    }

    openStockRoomLocationFindForm() {
        angular.element( '#stockRoomFamilyQuery' ).modal( 'show' );
        openStockRoomLocFindForm(this);
    }

    stockRoomLocFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.location = rows[0].location;
            }
        }
        angular.element( '#stockRoomFamilyQuery' ).modal( 'hide' );
    }

    openAssetNumberFindForm() {
        angular.element( '#assetNumberQuery' ).modal( 'show' );
        openAssetNumberFindForm(this);
    }

    assetNumberFindFormGridClickOK(rows) {
        if (rows.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.toolNum = rows[0].toolNum;
                this.record.description = rows[0].toolNumDesc;
            }
        }
        angular.element( '#assetNumberQuery' ).modal( 'hide' );
    }

    openFactoryCodeFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.factoryCode = selectedRow[0].factoryCode;
        }
    }

    getAssetNumber() {
        let params = {
            "toolNum":      this.record.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtAssetHistoryService.getAssetNumber(params).then(data => {
            if (data) {
                this.record.toolNum = data.toolNum;
                this.record.description = data.toolNumDesc;
            }
        });
    }
}

export default gtAssetHistoryController;
