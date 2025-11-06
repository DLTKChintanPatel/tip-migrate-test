'use strict';
import { Component, ElementRef, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtAssetsCurrentlyInUseService} from './gtAssetsCurrentlyInUse.service';
import BaseComponentController from '../../baseComponent.controller';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { FactoryFindFormComponent, FactoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { GtToolCurrentlyInUseReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtToolCurrentlyInUseReportRequestDTO.model';
import { SupplierSiteCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierSiteCodesRequestDTO.model';
import * as lodash from 'lodash';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-assets-currently-in-use',
    templateUrl: './gtAssetsCurrentlyInUse.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        LocationFindFormComponent,
        AssetNumberFindFormComponent,
        StockRoomLocFindFormComponent,
        LoginIdFindFormComponent,
        FactoryFindFormComponent,
        WorkCenterFindFormComponent,
        SupplierFindFormComponent,
        ToolTypeFindFormComponent,
        StockRoomFindFormComponent
    ]
})
export class GtAssetsCurrentlyInUse extends BaseComponentController implements OnInit, OnDestroy{
    findFormLoaded: {
        location?: boolean;
        assetNumber?: boolean;
        stockRoomLocation?: boolean;
        loginId?: boolean;
        factory?: boolean;
        workCenter?: boolean;
        supplier?: boolean;
        toolType?: boolean;
        stockRoom?: boolean;
    } = {}
    record: QueryValues = {};
    supplierMRUValues: string[];
    siteCodeList: string[];
    workCenterMRUValues: string[];

    locationFindFormComponent: LocationFindFormComponent;
    reportType: ReportType = {};
    @ViewChild(LocationFindFormComponent) set  locationFindFormInit(element: LocationFindFormComponent) {
        if (element && this.findFormLoaded.location) {
            this.locationFindFormComponent = element;
            this.openLocationCodeFindForm();
        }
    }

    assetNumberFindFormComponent: AssetNumberFindFormComponent;
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        if (element && this.findFormLoaded.assetNumber) {
            this.assetNumberFindFormComponent = element;
            this.openAssetNumberFindForm();
        }
    }

    stockRoomLocFindFormComponent: StockRoomLocFindFormComponent;
    @ViewChild(StockRoomLocFindFormComponent) set stockRoomLocFindFormInit(element: StockRoomLocFindFormComponent) {
        if (element && this.findFormLoaded.stockRoomLocation) {
            this.stockRoomLocFindFormComponent = element;
            this.openStockRoomLocationFindForm();
        }
    }

    loginIdFindFormComponent: LoginIdFindFormComponent;
    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(element: LoginIdFindFormComponent) {
        if (element && this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent = element;
            this.openLoginIdFindForm();
        }
    }

    factoryFindFormComponent: FactoryFindFormComponent;
    @ViewChild(FactoryFindFormComponent) set factoryFindFormtInit(element: FactoryFindFormComponent) {
        if (element && this.findFormLoaded.factory) {
            this.factoryFindFormComponent = element;
            this.openFactoryCodeFindForm();
        }
    }

    workCenterFindFormComponent: WorkCenterFindFormComponent;
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(element: WorkCenterFindFormComponent) {
        if (element && this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent = element;
            this.openWorkCenterFindForm();
        }
    }

    supplierFindFormComponent: SupplierFindFormComponent;
    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(element: SupplierFindFormComponent) {
        if (element && this.findFormLoaded.supplier) {
            this.supplierFindFormComponent = element;
            this.openSupplierFindForm();
        }
    }

    toolTypeFindFormComponent: ToolTypeFindFormComponent;
    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormInit(element: ToolTypeFindFormComponent){
        if (element && this.findFormLoaded.toolType) {
            this.toolTypeFindFormComponent = element;
            this.openAssetTypeFindForm();
        }
    }

    stockRoomFindFormComponent: StockRoomFindFormComponent;
    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(element: StockRoomFindFormComponent) {
        if (element && this.findFormLoaded.stockRoom) {
            this.stockRoomFindFormComponent = element;
            this.openStockRoomForm();
        }
    }
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;
    
    constructor(private gtAssetsCurrentlyInUseService: GtAssetsCurrentlyInUseService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtAssetsCurrentlyInUse", angularDataService, navigationService, null, tipSharedService, router);
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    activate() {
        this.supplierMRUValues = this.gtAssetsCurrentlyInUseService.getMRUList('supplierMRU');
        this.workCenterMRUValues = this.gtAssetsCurrentlyInUseService.getMRUList("workCenterMRU");
        this.siteCodeList = [];
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.dateTakenTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.dateTakenFrom = toDate;
            this.record.transaction = 'E';
            this.record.toolNum = null;
            this.record.stockRoomLocation = null;
            this.record.employee = null;
            this.record.dateDueFrom = null;
            this.record.dateDueTo = null;
            this.record.factoryCode = null;
            this.record.workCenter = null;
            this.record.locationCode = null;
            this.record.siteCode = null;
            this.record.supplier = null;
            this.record.shipperDocFrom = null;
            this.record.shipperDocTo = null;
            this.record.shipperNumber = null;
            this.record.groupByFactoryCode = false;
            this.record.showQuery = false;
        }
    }

    monthDiff(fromDate, toDate) {
        if (!fromDate || !toDate) {
            return -1;
        } else {
            return (toDate - fromDate) / (1000 * 60 * 60 * 24);
        }
    }

    onKeyUp(event) {
        if(event.key == "Enter") {
            this.triggerReport();
        }
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateTakenFrom", "dateTakenTo");
        let dateTakenDiff = this.monthDiff(this.record.dateTakenFrom, this.record.dateTakenTo);
        let dateDueDiff = 1;
        let shipperDocDiff = 1;
        if (this.record.dateDueFrom || this.record.dateDueTo) {
            dateDueDiff = this.monthDiff(this.record.dateDueFrom, this.record.dateDueTo);
        }
        if (this.record.shipperDocFrom || this.record.shipperDocTo) {
            shipperDocDiff = this.monthDiff(this.record.shipperDocFrom, this.record.shipperDocTo);
        }
        if (dateTakenDiff >= 0 && dateDueDiff >= 0 && shipperDocDiff >= 0) {
            if (this.record.supplier) {
                this.gtAssetsCurrentlyInUseService.addMRUEntry('supplierMRU', this.record.supplier);
            }
            if (this.record.workCenter) {
                this.gtAssetsCurrentlyInUseService.addMRUEntry('workCenterMRU', this.record.workCenter);
            }
            showModal('#downloadCommentsModel');
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].ENTER_VALID_DATE_RANGE, MESSAGE_DIALOG_BOX.OK);
        }
    }

    getDownloadOptions() {
        var options = [
            { 'value': 'PDF', 'text': this.vari[0].PDF_FILE },
            { 'value': 'EXCEL', 'text': this.vari[0].EXCEL_FILE }
        ];
        return options;
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'gt/generateAssetsCurrInUseReport', fields: this.prepParamsForReport()});
    }

    prepParamsForReport () {
        let params: GtToolCurrentlyInUseReportRequestDTO = {
            "dateTakenFrom":      this.record.dateTakenFrom ? dateToFrmtDate(this.record.dateTakenFrom) : null,
            "dateTakenTo":        this.record.dateTakenTo ? dateToFrmtDate(this.record.dateTakenTo) : null,
            "transaction":        this.record.transaction || "",
            "toolNum":            this.record.toolNum || "",
            "stockRoomLocation":  this.record.stockRoomLocation || "",
            "employee":           this.record.employee ? this.record.employee.toLowerCase() : "",
            "dateDueFrom":        this.record.dateDueFrom ? dateToFrmtDate(this.record.dateDueFrom) : null,
            "dateDueTo":          this.record.dateDueTo ? dateToFrmtDate(this.record.dateDueTo) : null,
            "factoryCode":        this.record.factoryCode || "",
            "locationCode":       this.record.locationCode || "",
            "siteCode":           this.record.siteCode || "",
            "supplier":           this.record.supplier || "",
            "shipperDocFrom":     this.record.shipperDocFrom ? dateToFrmtDate(this.record.shipperDocFrom) : null,
            "shipperDocTo":       this.record.shipperDocTo ? dateToFrmtDate(this.record.shipperDocTo) : null,
            "shipperNumber":      this.record.shipperNumber || "",
            "gtype":              this.record.gtype || "",
            "stockRoom":          this.record.stockRoom || "",
            "businessUnit":       this.userData.businessUnit,
            "groupByFactoryCode": this.record.groupByFactoryCode ? "T" : "F",
            "showQuery":          this.record.showQuery ? "T" : "F",
            "isReportTypePDF":    this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    openAssetTypeFindForm() {
        if(this.findFormLoaded.toolType) {
            this.toolTypeFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.toolType = true;
        }
    }

    toolTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row && row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        if(this.findFormLoaded.stockRoom) {
            this.stockRoomFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.stockRoom = true;
        }
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row && row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openLoginIdFindForm() {
        if(this.findFormLoaded.loginId) {
            this.loginIdFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.loginId = true;
        }
    }

    loginIdFindFormGridClickOK(rows: LoginIdFindFormEvent) {
        if (rows && rows.length > 0) {
            this.record.employee = rows[0].loginId;
        }
    }

    openFactoryCodeFindForm () {
        if(this.findFormLoaded.factory) {
            this.factoryFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.factory = true;
        }
    }

    factoryFindFormGridClickOK ( selectedRow: FactoryFindFormEvent) {
        if (selectedRow && selectedRow.length > 0) {
            this.record.factoryCode = selectedRow[0].factoryCode;
        }
    }

    openSupplierFindForm () {
        if(this.findFormLoaded.supplier) {
            this.supplierFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.supplier = true;
        }
    }

    supplierFindFormGridClickOK (selectedRows: SupplierFindFormEvent) {
        if (selectedRows && selectedRows[0] && selectedRows[0].supplierNumber) {
            this.record.supplier = selectedRows[0].supplierNumber;
            this.supplierChanged();
        }
    }

    supplierChanged() {
        this.siteCodeList = [];
        var params: SupplierSiteCodesRequestDTO = {
            "supplier":     this.record.supplier,
            "businessUnit": this.userData.businessUnit
        };

        return this.gtAssetsCurrentlyInUseService.getSupplierSiteCodes(params).subscribe(data => {
            if (data.siteCodes) {
                this.siteCodeList = lodash.cloneDeep(data.siteCodes);
                this.siteCodeList.unshift('');
            }
        });
    }

    openLocationCodeFindForm() {
        if(this.findFormLoaded.location) {
            let findFormParams = {'moduleType' : "GT"};
            this.locationFindFormComponent.showFindForm(findFormParams);
        } else {
            this.findFormLoaded.location = true;
        }
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        if (data && data.length > 0 && this.record.transaction == 'E') {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openStockRoomLocationFindForm() {
        if(this.findFormLoaded.stockRoomLocation) {
            this.stockRoomLocFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.stockRoomLocation = true;
        }
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows && rows.length > 0) {
            this.record.stockRoomLocation = rows[0].location;
        }
    }

    transactionChanged() {
        if (this.record.transaction == 'E') {
            this.record.siteCode = null;
            this.record.supplier = null;
            this.siteCodeList = [];
            this.record.shipperNumber = null;
            this.record.shipperDocFrom = null;
            this.record.shipperDocTo = null;
        } else {
            if (this.record.transaction == 'T') {
                this.record.siteCode = null;
                this.record.supplier = null;
                this.record.shipperNumber = null;
                this.record.shipperDocFrom = null;
                this.record.shipperDocTo = null;
                this.record.dateDueFrom = null;
                this.record.dateDueTo = null;
            }
            this.record.factoryCode = null;
            this.record.workCenter = null;
            this.record.locationCode = null;
            this.record.groupByFactoryCode = false;
        }
    }

    openAssetNumberFindForm() {
        if(this.findFormLoaded.assetNumber) {
            this.assetNumberFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.assetNumber = true;
        }
    }

    assetNumberFindFormGridClickOK(data: AssetNumberFindFormResponseType) {
        if (data.selectedRows && data.selectedRows.length > 0) {
            this.record.toolNum = data.selectedRows[0].toolNum;
        }
    }

    openWorkCenterFindForm() {
        if(this.findFormLoaded.workCenter) {
            this.workCenterFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.workCenter = true;
        }
    }

    workCenterFindFormGridClickOK(row: WorkCenterFindFormEvent) {
        if (row && row.length > 0 && this.record.transaction == 'E') {
            this.record.workCenter = row[0].workCenter;
        }
    }

    trackTabBy(obj: any) {
		return obj.value;
	}
}

export type ReportType = {
    value?: string,
    text?: string
}

interface QueryValues{
    gtype?: string;
    stockRoom?: string;
    dateTakenTo?: any;
    dateTakenFrom?: any;
    transaction?: string;
    toolNum?: string;
    stockRoomLocation?: string;
    employee?: string;
    dateDueFrom?: any;
    dateDueTo?: any;
    factoryCode?: string;
    workCenter?: string;
    locationCode?: string;
    siteCode?: string;
    supplier?: string;
    shipperDocFrom?: any;
    shipperDocTo?: any;
    shipperNumber?: string;
    groupByFactoryCode?: boolean;
    showQuery?: boolean;
}// Missing CommonModule export
