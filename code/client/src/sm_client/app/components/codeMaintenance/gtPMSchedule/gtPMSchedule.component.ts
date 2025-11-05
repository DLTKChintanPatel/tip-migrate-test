'use strict';
import { Component, Inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtPMScheduleService} from './gtPMSchedule.service';
import BaseComponentController from '../../baseComponent.controller';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import moment from 'moment';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { WorkCenterFindFormComponent, WorkCenterFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { ProcedureCodeFindFormComponent, ProcedureCodeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/procedureCodeFindForm/procedureCodeFindForm.component';
import { AssetStatusFindFormComponent, AssetStatusFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetStatusFindForm/assetStatusFindForm.component';
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { AssetCategoryFindFormComponent, AssetCategoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.component';
import { Router } from '@angular/router';
import { GtPmScheduleDTO } from 'src/sm_client/app/common/dataservice/dto/gtPmScheduleDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';

@Component({
	selector: 'gt-pm-schedule',
    templateUrl: './gtPMSchedule.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        StockRoomFindFormComponent,
        AssetNumberFindFormComponent,
        LocationFindFormComponent,
        PartNumberFindFormComponent,
        ToolTypeFindFormComponent,
        WorkCenterFindFormComponent,
        ProcedureCodeFindFormComponent,
        AssetStatusFindFormComponent,
        StockRoomLocFindFormComponent,
        AssetCategoryFindFormComponent
    ]
})
export class GtPMSchedule extends BaseComponentController implements OnInit, OnDestroy{
    record: QueryValues;
    workCenterMRUValues: string[];
    reportType: ReportType = {};

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    toolTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    procedureCodeFindForm = new LazyLoadedChildHelper<ProcedureCodeFindFormComponent>();
    assetStatusFindForm = new LazyLoadedChildHelper<AssetStatusFindFormComponent>();
    stockRoomLocFindForm = new LazyLoadedChildHelper<StockRoomLocFindFormComponent>();
    assetCategoryFindForm = new LazyLoadedChildHelper<AssetCategoryFindFormComponent>();

    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    @ViewChild(PartNumberFindFormComponent) set partNumberFindFormInit(e: PartNumberFindFormComponent) {
        this.partNumberFindForm.componentSetter(e);
    }

    @ViewChild(ToolTypeFindFormComponent) set toolTypeFindFormInit(e: ToolTypeFindFormComponent) {
        this.toolTypeFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(e);
    }

    @ViewChild(ProcedureCodeFindFormComponent) set procedureCodeFindFormInit(e: ProcedureCodeFindFormComponent) {
        this.procedureCodeFindForm.componentSetter(e);
    }

    @ViewChild(AssetStatusFindFormComponent) set assetStatusFindFormInit(e: AssetStatusFindFormComponent) {
        this.assetStatusFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomLocFindFormComponent) set stockRoomLocFindFormInit(e: StockRoomLocFindFormComponent) {
        this.stockRoomLocFindForm.componentSetter(e);
    }

    @ViewChild(AssetCategoryFindFormComponent) set assetCategoryFindFormInit(e: AssetCategoryFindFormComponent) {
        this.assetCategoryFindForm.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownloadFileComponent: TipDownloadFileComponent;
    
    constructor(private gtPMScheduleService: GtPMScheduleService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtPMSchedule", angularDataService, navigationService, null, tipSharedService, router);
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
        this.record = {};
        this.reportType = { 'value': 'PDF', 'text': '{{vm.vari[0].PDF_FILE}}' };
        if (this.userData.gtData) {
            this.record.gtype = this.userData.gtData.gtype;
            this.record.stockRoom = this.userData.gtData.stockRoom;
            this.record.groupBy = "S";
            this.record.reportSelection = "D";
            this.record.reportOption = "P";
            this.record.orderBy = "D";
            this.record.useToolFilter = true;
            this.record.filterArticle = true;
            this.record.filterWeekly = true;
            this.record.filterMonthly = true;
            this.record.filterSemiAnnual = true;
            this.record.filterAnnual = true;
            this.record.filterUses = true;
            this.record.filterInterval = true;
            this.record.filterQuarterly = true;
            this.record.dateCreatedFrom = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() + 30);
            this.record.dateCreatedTo = toDate;
            this.workCenterMRUValues = this.gtPMScheduleService.getMRUList("workCenterMRU");
        }
    }

    isValid(record) {
        if (moment(record.dateCreatedFrom).isAfter(record.dateCreatedTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.isValid(this.record)) {
            showModal('#downloadCommentsModel');
        } else {
            this.tipSharedService.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
        }
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownloadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/gtPmSchedule', fields: this.prepParamsForReport()});
    }

    prepParamsForReport () {
        if (this.record.workCenter) {
            this.gtPMScheduleService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        let params: GtPmScheduleDTO = {
            "dateCreatedFrom":  dateToFrmtDate(this.record.dateCreatedFrom),
            "dateCreatedTo":    dateToFrmtDate(this.record.dateCreatedTo),
            "toolNum":          this.record.toolNum ? this.record.toolNum : "",
            "toolNumDesc":      this.record.toolNumDesc ? this.record.toolNumDesc : "",
            "category":         this.record.category ? this.record.category : "",
            "location":         this.record.location ? this.record.location : "",
            "gtStatusCode":     this.record.gtStatusCode ? this.record.gtStatusCode : "",
            "commRefNum":       this.record.commRefNum ? this.record.commRefNum : "",
            "workCenter":       this.record.workCenter ? this.record.workCenter : "",
            "locationCode":     this.record.locationCode ? this.record.locationCode : "",
            "gtype":            this.record.gtype ? this.record.gtype : "",
            "stockRoom":        this.record.stockRoom ? this.record.stockRoom : "",
            "useToolFilter":    this.record.useToolFilter,
            "filterArticle":    this.record.filterArticle,
            "filterWeekly":     this.record.filterWeekly,
            "filterMonthly":    this.record.filterMonthly,
            "filterQuarterly":  this.record.filterQuarterly,
            "filterSemiAnnual": this.record.filterSemiAnnual,
            "filterAnnual":     this.record.filterAnnual,
            "filterUses":       this.record.filterUses,
            "filterInterval":   this.record.filterInterval,
            "reportSelection":  this.record.reportSelection,
            "reportOption":     this.record.reportOption,
            "orderBy":          this.record.orderBy,
            "businessUnit":     this.userData.businessUnit,
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    openLocationCodeFindForm() {
        let findFormParams = {'moduleType': "GT"};
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm(findFormParams);
        });
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        if (data && data.length > 0) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openAssetTypeFindForm() {
        this.toolTypeFindForm.loadComponent().then(component => {
            component.showFindForm(undefined);
        });
    }

    toolTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row && row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        this.stockRoomFindForm.loadComponent().then(component => {
            component.showFindForm(undefined);
        });
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row && row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
        }
    }

    openWorkCenterFindForm() {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(row: WorkCenterFindFormEvent) {
        if (row && row.length > 0) {
            this.record.workCenter = row[0].workCenter;
        }
    }

    openProcedureCodeFindForm() {
        this.procedureCodeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    procedureCodeFindFormGridClickOK(rows: ProcedureCodeFindFormEvent) {
        if (rows && rows.length > 0) {
            this.record.commRefNum = rows[0].commRefNum;
        }
    }

    openAssetStatusFindForm() {
        this.assetStatusFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetStatusFindFormGridClickOK(rows: AssetStatusFindFormEvent) {
        if (rows && rows.length > 0) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
        }
    }

    openStockRoomLocationFindForm() {
        this.stockRoomLocFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows && rows.length > 0) {
            this.record.location = rows[0].location;
        }
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(data: AssetNumberFindFormResponseType) {
        if (data && data.selectedRows && data.selectedRows.length > 0) {
            this.record.toolNum = data.selectedRows[0].toolNum;
            this.record.toolNumDesc = data.selectedRows[0].toolNumDesc;
        }
    }

    openCategoryCodeFindForm() {
        this.assetCategoryFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetCategoryFindFormGridClickOK(rows: AssetCategoryFindFormEvent) {
        if (rows && rows.length > 0) {
            this.record.category = rows[0].caCategory;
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

interface QueryValues{
    gtype?: string;
    stockRoom?: string;
    groupBy?: string;
    reportSelection?: string;
    reportOption?: string;
    orderBy?: string;
    useToolFilter?: boolean;
    filterArticle?: boolean;
    filterWeekly?: boolean;
    filterMonthly?: boolean;
    filterSemiAnnual?: boolean;
    filterAnnual?: boolean;
    filterUses?: boolean;
    filterInterval?: boolean;
    filterQuarterly?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    workCenter?: string;
    toolNum?: string;
    toolNumDesc?: string;
    category?: string;
    location?: string;
    gtStatusCode?: string;
    commRefNum?: string;
    locationCode?: string;
}
