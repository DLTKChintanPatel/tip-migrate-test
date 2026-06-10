'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtAssetHistoryService} from './gtAssetHistory.service';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { ProjectFindFormComponent, ProjectFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import BaseComponentController from '../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { WorkOrderFindFormComponent, WorkOrderFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { GtMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtMasterRequestDTO.model';
import { GtAssetHistoryDTO } from 'src/sm_client/app/common/dataservice/dto/gtAssetHistoryDTO.model';
import * as lodash from 'lodash';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-asset-history',
    templateUrl: './gtAssetHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        SupplierFindFormComponent,
        LocationFindFormComponent,
        FactoryFindFormComponent,
        ProjectFindFormComponent,
        WorkCenterFindFormComponent,
        ToolTypeFindFormComponent,
        StockRoomFindFormComponent,
        StockRoomLocFindFormComponent,
        AssetNumberFindFormComponent,
        WorkOrderFindFormComponent,
        LoginIdFindFormComponent
    ]
})
export class GtAssetHistory extends BaseComponentController implements OnInit, OnDestroy {
    findFormLoaded: {
        supplier?: boolean;
        locationCode?: boolean;
        factory?: boolean;
        project?: boolean;
        workCenter?: boolean;
        assetType?: boolean;
        stockRoom?: boolean;
        stockRoomLoc?: boolean;
        assetNumber?: boolean;
        workOrder?: boolean;
        loginId?: boolean;
    } = {};
    vari: any[];
    workOrderMRUValues: string[];
    workCenterMRUValues: string[];
    supplierMRUValues: string[];
    reportType: ReportType = {};

    record: QueryValues = {};
    siteCodeList: string[];
    isEmployeeTransactionEnabled: boolean;
    isSupplierTransactionEnabled: boolean;
    isTransferTransactionEnabled: boolean;
    screenIsViewOnly: boolean;
    isCheckedInEmployee: boolean;

    supplierFindFormComponent: SupplierFindFormComponent;
    locationFindFormComponent: LocationFindFormComponent;
    factoryFindFormComponent: FactoryFindFormComponent;
    projectFindFormComponent: ProjectFindFormComponent;
    workCenterFindFormComponent: WorkCenterFindFormComponent;
    assetTypeFindFormComponent: ToolTypeFindFormComponent;
    stockRoomFindFormComponent: StockRoomFindFormComponent;
    stockRoomLocFindFormComponent: StockRoomLocFindFormComponent;
    assetNumberFindFormComponent: AssetNumberFindFormComponent;
    workOrderFindFormComponent: WorkOrderFindFormComponent;
    loginIdFindFormComponent: LoginIdFindFormComponent;

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        if (element && this.findFormLoaded.supplier) {
            this.supplierFindFormComponent = element;
            this.openSupplierFindForm();
        }
    }

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if (element && this.findFormLoaded.locationCode) {
            this.locationFindFormComponent = element;
            this.openLocationCodeFindForm();
        }
    }
    
    @ViewChild(FactoryFindFormComponent) set factoryFindFormInit(element: FactoryFindFormComponent) {
        if (element && this.findFormLoaded.factory) {
            this.factoryFindFormComponent = element;
            this.openFactoryFindForm();
        }
    }

    @ViewChild(ProjectFindFormComponent) set projectFindFormInit(element: ProjectFindFormComponent) {
        if (element && this.findFormLoaded.project) {
            this.projectFindFormComponent = element;
            this.openProjectFindForm();
        }
    }
    
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        if (element && this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent = element;
            this.openWorkCenterFindForm();
        }
    }

    @ViewChild(ToolTypeFindFormComponent) set assetTypeFindFormInit(element: ToolTypeFindFormComponent) {
        if (element && this.findFormLoaded.assetType) {
            this.assetTypeFindFormComponent = element;
            this.openAssetTypeFindForm();
        }
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(element: StockRoomFindFormComponent) {
        if (element && this.findFormLoaded.stockRoom) {
            this.stockRoomFindFormComponent = element;
            this.openStockRoomForm();
        }
    }

    @ViewChild(StockRoomLocFindFormComponent) set stockRoomLocFindFormInit(element: StockRoomLocFindFormComponent) {
        if (element && this.findFormLoaded.stockRoomLoc) {
            this.stockRoomLocFindFormComponent = element;
            this.openStockRoomLocationFindForm();
        }
    }

    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        if (element && this.findFormLoaded.assetNumber) {
            this.assetNumberFindFormComponent = element;
            this.openAssetNumberFindForm();
        }
    }

    @ViewChild(WorkOrderFindFormComponent) set workOrderFindFormInit(element: WorkOrderFindFormComponent) {
        if (element && this.findFormLoaded.workOrder) {
            this.workOrderFindFormComponent = element;
            this.openWorkOrderFindForm();
        }
    }

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if (element && this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent = element;
            this.openAssignedToFindFormIn(this.isCheckedInEmployee);
        }
    }
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private gtAssetHistoryService: GtAssetHistoryService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtAssetHistory", angularDataService, navigationService, null, tipSharedService, router);
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.initialization();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        this.workOrderMRUValues = this.gtAssetHistoryService.getMRUList("workOrderMRU");
        this.workCenterMRUValues = this.gtAssetHistoryService.getMRUList("workCenterMRU");
        this.supplierMRUValues = this.gtAssetHistoryService.getMRUList("supplierMRU");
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
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if ((this.record.dateCreatedFrom != null && this.record.dateCreatedTo == null) || (this.record.dateCreatedFrom == null && this.record.dateCreatedTo != null)) {
            this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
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
                    this.tipSharedService.messageDialogBoxService.show("Enter valid date of shipper range", MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (this.record.dateShipperFrom != null && this.record.dateShipperTo != null) {
                        shipperDays = this.validateDates(this.record.dateShipperFrom, this.record.dateShipperTo);
                    }
                }
            }
            if (days >= 0 && shipperDays >= 0) {
                this.updateMRUs();
                showModal('#downloadCommentsModel');
            } else {
                if (days < 0) {
                    this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.tipSharedService.messageDialogBoxService.show("Enter valid date of shipper range", MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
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
        let params: GtAssetHistoryDTO = {
            "dateCreatedFrom": this.record.dateCreatedFrom,
            "dateCreatedTo":   this.record.dateCreatedTo,
            "toAddedDate":     toNextDate,
            "toolNum":         this.record.toolNum || "",
            "location":        this.record.location || "",
            "workOrder":       this.record.workOrder || "",
            "project":         this.record.project || "",
            "checkedInBy":     lodash.toUpper(this.record.checkedInBy) || "",
            "checkedOutBy":    lodash.toUpper(this.record.checkedOutBy) || "",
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
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    updateMRUs () {
        if (this.record.workOrder) {
            this.gtAssetHistoryService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.workCenter) {
            this.gtAssetHistoryService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        if (this.record.supplier) {
            this.gtAssetHistoryService.addMRUEntry('supplierMRU', this.record.supplier);
        }
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'gt/gtAssetHistory', fields: this.prepParamsForReport()});
    }

    validateSupplierAndGetSiteCodes() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        this.gtAssetHistoryService.getSupplierName(params).subscribe(data => {
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            if (this.siteCodeList) {
                this.siteCodeList.sort();
                if (!this.isEmployeeTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
                    this.record.siteCode = '';
                }
            }
        });
    }

    openSupplierFindForm () {
        if (this.findFormLoaded.supplier) {
            this.supplierFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.supplier = true;
        }
    }

    supplierFindFormOkClicked (selectedRows: SupplierFindFormEvent) {
        if (!this.isEmployeeTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.supplier = selectedRows[0].supplierNumber;
        }
    }

    openLocationCodeFindForm() {
        if (this.findFormLoaded.locationCode) {
            let findFormParams = {moduleType: "GT"};
            this.locationFindFormComponent.showFindForm(findFormParams);            
        } else {
            this.findFormLoaded.locationCode = true;
        }
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openProjectFindForm () {
        if (this.findFormLoaded.project) {
            this.projectFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.project = true;
        }
    }

    projectFindFormOkClicked(selectedRow: ProjectFindFormEvent ) {
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.project = selectedRow[0].project;
            this.record.contract = selectedRow[0].contract;
            this.record.priorityRating = selectedRow[0].priorityRating;
        }
    }

    openAssignedToFindFormIn(isCheckedIn: boolean) {
        this.isCheckedInEmployee = isCheckedIn;
        if (this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if (!this.screenIsViewOnly) {
            if (this.isCheckedInEmployee == true) {
                this.record.checkedInBy = data[0].loginId;
            } else {
                this.record.checkedOutBy = data[0].loginId;
            }
        }
    }

    openAssetTypeFindForm() {
        if (this.findFormLoaded.assetType) {
            this.assetTypeFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.assetType = true;
        }
    }

    assetTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.gtype = row[0].gtype;
            }
        }
    }

    openStockRoomForm() {
        if (this.findFormLoaded.stockRoom) {
            this.stockRoomFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.stockRoom = true;
        }
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.stockRoom = row[0].stockRoom;
            }
        }
    }

    openWorkCenterFindForm () {
        if (this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.workCenter = true;
        }
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent) {
        if (selectedRows && selectedRows.length > 0 && !this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.workCenter = selectedRows[0].workCenter;
        }
    }

    openWorkOrderFindForm () {
        if (this.findFormLoaded.workOrder) {
            this.workOrderFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.workOrder = true;
        }
    }

    workOrderFindOkClicked(selectedRow: WorkOrderFindFormEvent) {
        if (!this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.workOrder = selectedRow.workOrder;
        }
    }

    openStockRoomLocationFindForm() {
        if (this.findFormLoaded.stockRoomLoc) {
            this.stockRoomLocFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.stockRoomLoc = true;
        }
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.location = rows[0].location;
            }
        }
    }

    openAssetNumberFindForm() {
        if (this.findFormLoaded.assetNumber) {
            this.assetNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.assetNumber = true;
        }
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows && rows.selectedRows) {
            if (!this.screenIsViewOnly) {
                this.record.toolNum = rows.selectedRows[0].toolNum;
                this.record.description = rows.selectedRows[0].toolNumDesc;
            }
        }
    }

    openFactoryFindForm() {
        if (this.findFormLoaded.factory) {
            this.factoryFindFormComponent.showFindForm();            
        } else {
            this.findFormLoaded.factory = true;
        }
    }

    factoryFindFormOkClicked (selectedRows: FactoryFindFormEvent) {
        if (selectedRows && selectedRows[0].factoryCode 
            && !this.isSupplierTransactionEnabled && !this.isTransferTransactionEnabled && !this.screenIsViewOnly) {
            this.record.factoryCode = selectedRows[0].factoryCode;
        }
    }

    getAssetNumber() {
        let params: GtMasterRequestDTO = {
            "toolNum":      this.record.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.gtAssetHistoryService.getGTMasterRecord(params).subscribe(data => {
            if (data) {
                this.record.toolNum = data.toolNum;
                this.record.description = data.toolNumDesc;
            }
        });
    }
    
    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    trackTabBy(obj: any) {
		return obj.value;
	}
}

export type ReportType = {
    value?: string,
    text?: string
}

interface QueryValues {
    checkedInBy?: string;
    checkedOutBy?: string;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    dateShipperFrom?: any;
    dateShipperTo?: any;
    description?: string;
    factoryCode?: string;
    groupBy?: boolean;
    gtype?: string;
    location?: string;
    locationCode?: string;
    project?: string;
    shipperNumber?: string;
    showSqlQuery?: boolean;
    siteCode?: string;
    stockRoom?: string;
    supplier?: string;
    toolNum?: string;
    transaction?: string;
    workCenter?: string;
    workOrder?: string;
    contract?: string;
    priorityRating?: string;
}
