'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtCalibrationScheduleService} from './gtCalibrationSchedule.service';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import BaseComponentController from '../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { AssetStatusFindFormComponent, AssetStatusFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetStatusFindForm/assetStatusFindForm.component';
import { fillUpFromToDatesIfNull } from '../../../utils/tipElementUtils';
import moment from 'moment';
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { GtCalibrationScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalibrationScheduleDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-calibration-schedule',
    templateUrl: './gtCalibrationSchedule.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        AssetNumberFindFormComponent,
        StockRoomLocFindFormComponent,
        ProcedureCodeFindFormComponent,
        LocationFindFormComponent,
        SupplierFindFormComponent,
        ToolTypeFindFormComponent,
        AssetStatusFindFormComponent,
        LoginIdFindFormComponent,
        WorkCenterFindFormComponent,
        StockRoomFindFormComponent
    ],  })
export class GtCalibrationSchedule extends BaseComponentController implements OnInit, OnDestroy {
    vari: any[];
    siteCodeList: string[];
    workCenterMRUValues: string[];
    supplierMRUValues: string[];
    record: QueryValues = {};
    screenIsViewOnly: boolean;
    reportType: ReportType = {};

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    stockRoomLocFindForm = new LazyLoadedChildHelper<StockRoomLocFindFormComponent>();
    procedureCodeFindForm = new LazyLoadedChildHelper<ProcedureCodeFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    assetTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    assetStatusFindForm = new LazyLoadedChildHelper<AssetStatusFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomLocFindFormComponent) set stockRoomLocFindFormInit(e: StockRoomLocFindFormComponent) {
        this.stockRoomLocFindForm.componentSetter(e);
    }

    @ViewChild(ProcedureCodeFindFormComponent) set procedureCodeFindFormInit(e: ProcedureCodeFindFormComponent) {
        this.procedureCodeFindForm.componentSetter(e);
    }

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    @ViewChild(SupplierFindFormComponent) set supplierFindFormInit(e: SupplierFindFormComponent) {
        this.supplierFindForm.componentSetter(e);
    }

    @ViewChild(ToolTypeFindFormComponent) set assetTypeFindFormInit(e: ToolTypeFindFormComponent) {
        this.assetTypeFindForm.componentSetter(e);
    }

    @ViewChild(AssetStatusFindFormComponent) set assetStatusFindFormInit(e: AssetStatusFindFormComponent) {
        this.assetStatusFindForm.componentSetter(e);
    }

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private gtCalibrationScheduleService: GtCalibrationScheduleService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtCalibrationSchedule", angularDataService, navigationService, null, tipSharedService, router);
        this.record = {};
    }

    ngOnInit(): void {
        super.onInit();
        this.activate();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }
    
    activate() {
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.groupBy = "N";
            this.record.reportSelection = "D";
            this.record.reportOption = "P";
            this.record.orderBy = "D";
            this.record.useToolFilter = true;
            this.record.dateCreatedFrom = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() + 30);
            this.record.dateCreatedTo = toDate;
            this.siteCodeList = [];
            this.workCenterMRUValues = this.gtCalibrationScheduleService.getMRUList("workCenterMRU");
            this.supplierMRUValues = this.gtCalibrationScheduleService.getMRUList("supplierMRU");
        }
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.record.dateCreatedFrom && this.record.dateCreatedTo && moment(this.record.dateCreatedFrom).isAfter(this.record.dateCreatedTo)) {
            this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
        } else {
            this.updateMRUs();
            showModal('#downloadCommentsModel');
        }
    }

    updateMRUs () {
        if (this.record.workCenter) {
            this.gtCalibrationScheduleService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        if (this.record.supplier) {
            this.gtCalibrationScheduleService.addMRUEntry('supplierMRU', this.record.supplier);
        }
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/gtCalibrationSchedule', fields: this.prepParamsForReport()});
    }

    prepParamsForReport () {
        let params: GtCalibrationScheduleDTO = {
            "dateCreatedFrom": dateToFrmtDate(this.record.dateCreatedFrom),
            "dateCreatedTo":   dateToFrmtDate(this.record.dateCreatedTo),
            "toolNum":         this.record.toolNum ? this.record.toolNum : "",
            "category":        this.record.category ? this.record.category : "",
            "location":        this.record.location ? this.record.location : "",
            "gtStatusCode":    this.record.gtStatusCode ? this.record.gtStatusCode : "",
            "commRefNum":      this.record.commRefNum ? this.record.commRefNum : "",
            "workCenter":      this.record.workCenter ? this.record.workCenter : "",
            "locationCode":    this.record.locationCode ? this.record.locationCode : "",
            "technician":      this.record.technician ? this.record.technician : "",
            "supplier":        this.record.supplier ? this.record.supplier : "",
            "siteCode":        this.record.siteCode ? this.record.siteCode : "",
            "gtype":           this.record.gtype ? this.record.gtype : "",
            "stockRoom":       this.record.stockRoom ? this.record.stockRoom : "",
            "useToolFilter":   this.record.useToolFilter,
            "groupBy":         this.record.groupBy,
            "reportSelection": this.record.reportSelection,
            "reportOption":    this.record.reportOption,
            "orderBy":         this.record.orderBy,
            "businessUnit":    this.userData.businessUnit,
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    validateSupplierAndGetSiteCodes() {
        let params: SupplierNameRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "supplier":     this.record.supplier
        };
        this.gtCalibrationScheduleService.getSupplierName(params).subscribe(data => {
            this.siteCodeList = data.siteCodeList ? data.siteCodeList : [];
            this.siteCodeList.sort();
        });
    }

    changeReportOption(value: boolean) {
        if (value) {
            this.record.supplier = "";
            this.record.siteCode = "";
            this.siteCodeList = [];
        }
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows && rows.selectedRows) {
            this.record.toolNum = rows.selectedRows[0].toolNum;
        }
    }

    openStockRoomLocationFindForm() {
        this.stockRoomLocFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows.length > 0) {
            this.record.location = rows[0].location;
        }
    }

    openProcedureCodeFindForm() {
        this.procedureCodeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    procedureCodeFindFormGridClickOK(rows: ProcedureCodeFindFormEvent) {
        if (rows.length > 0) {
            this.record.commRefNum = rows[0].commRefNum;
        }
    }

    openLocationCodeFindForm() {
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        if (data && data.length > 0 && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openSupplierFindForm () {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow) {
            this.record.supplier = selectedRow[0].supplierNumber;
        }
    }

    openAssetTypeFindForm() {
        this.assetTypeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.gtype = row[0].gtype;
            }
        }
    }
    
    openAssetStatusFindForm() {
        this.assetStatusFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetStatusFindFormGridClickOK(rows: AssetStatusFindFormEvent) {
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
        }
    }

    openToBeAuditedFindForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        this.record.technician = data[0].loginId;        
    }
    
    openWorkCenterFindForm () {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent) {
        if (!this.screenIsViewOnly) {
            this.record.workCenter = selectedRows[0].workCenter;
        }
    }

    openStockRoomForm() {
        this.stockRoomFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row.length > 0) {
            if (!this.screenIsViewOnly) {
                this.record.stockRoom = row[0].stockRoom;
            }
        }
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
    category?: string;
    commRefNum?: string;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    groupBy?: string;
    gtStatusCode?: string;
    gtype?: string;
    location?: string;
    locationCode?: string;
    orderBy?: string;
    reportOption?: string;
    reportSelection?: string;
    siteCode?: string;
    stockRoom?: string;
    supplier?: string;
    technician?: string;
    toolNum?: string;
    useToolFilter?: boolean;
    workCenter?: string;
}
