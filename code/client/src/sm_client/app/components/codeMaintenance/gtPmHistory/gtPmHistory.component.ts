'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtPmHistoryService} from './gtPmHistory.service';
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
import { AssetStatusFindFormComponent, AssetStatusFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetStatusFindForm/assetStatusFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetCategoryFindFormComponent, AssetCategoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.component';
import { Router } from '@angular/router';
import { GtPmHistoryReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtPmHistoryReportRequestDTO.model';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-pm-history',
    templateUrl: './gtPmHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        StockRoomFindFormComponent,
        AssetNumberFindFormComponent,
        StockRoomLocFindFormComponent,
        LocationFindFormComponent,
        ToolTypeFindFormComponent,
        AssetStatusFindFormComponent,
        WorkCenterFindFormComponent,
        AssetCategoryFindFormComponent
    ]
})
export class GtPmHistory extends BaseComponentController implements OnInit, OnDestroy {
    vari: any[];
    workCenterMRUValues: string[];
    record: QueryValues = {};
    reportType: ReportType = {};

    assetNumberFindForm = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    stockRoomLocFindForm = new LazyLoadedChildHelper<StockRoomLocFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    assetTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    assetStatusFindForm = new LazyLoadedChildHelper<AssetStatusFindFormComponent>();
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();
    assetCategoryFindForm = new LazyLoadedChildHelper<AssetCategoryFindFormComponent>();

    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(e: AssetNumberFindFormComponent) {
        this.assetNumberFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomLocFindFormComponent) set stockRoomLocFindFormInit(e: StockRoomLocFindFormComponent) {
        this.stockRoomLocFindForm.componentSetter(e);
    }

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(e: LocationFindFormComponent) {
        this.locationFindForm.componentSetter(e);
    }

    @ViewChild(ToolTypeFindFormComponent) set assetTypeFindFormInit(e: ToolTypeFindFormComponent) {
        this.assetTypeFindForm.componentSetter(e);
    }

    @ViewChild(AssetStatusFindFormComponent) set assetStatusFindFormInit(e: AssetStatusFindFormComponent) {
        this.assetStatusFindForm.componentSetter(e);
    }

    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormInit(e: WorkCenterFindFormComponent) {
        this.workCenterFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    @ViewChild(AssetCategoryFindFormComponent) set assetCategoryFindFormInit(e: AssetCategoryFindFormComponent) {
        this.assetCategoryFindForm.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private gtPmHistoryService: GtPmHistoryService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtPmHistory", angularDataService, navigationService, null, tipSharedService, router);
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
            this.record.groupBy = "Asset Number";
            this.record.maintenanceDateTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.maintenanceDateFrom = toDate;
            this.record.addNewArticle = true;
            this.record.addMonthLy = true;
            this.record.addWeekly = true;
            this.record.addQuarterly = true;
            this.record.addSemiAnnual = true;
            this.record.addAnnual = true;
            this.record.addUses = true;
            this.record.addInterval = true;
            this.workCenterMRUValues = this.gtPmHistoryService.getMRUList("workCenterMRU");
        }
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "maintenanceDateFrom", "maintenanceDateTo");
        if ((this.record.maintenanceDateFrom != null && this.record.maintenanceDateTo == null) || (this.record.maintenanceDateFrom == null && this.record.maintenanceDateTo != null)) {
            this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
        } else {
            let days = 0;
            if (this.record.maintenanceDateFrom != null && this.record.maintenanceDateTo != null) {
                days = this.validateDates(this.record.maintenanceDateFrom, this.record.maintenanceDateTo);
            } else {
                days = -1;
            }
            if (days >= 0) {
                this.updateMRUs();
                showModal('#downloadCommentsModel');
            } else {
                if (days < 0) {
                    this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
                }
            }
        }
    }

    updateMRUs() {
        if (this.record.workCenter) {
            this.gtPmHistoryService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    downloadReport() {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'gt/generatePmHistoryReport', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let pmTypes = [];
        if (this.record.addNewArticle) {
            pmTypes.push('New Article');
        }
        if (this.record.addWeekly) {
            pmTypes.push('Weekly');
        }
        if (this.record.addMonthLy) {
            pmTypes.push('Monthly');
        }
        if (this.record.addQuarterly) {
            pmTypes.push('Quarterly');
        }
        if (this.record.addSemiAnnual) {
            pmTypes.push('Semi-Annual');
        }
        if (this.record.addAnnual) {
            pmTypes.push('Annual');
        }
        if (this.record.addUses) {
            pmTypes.push('Uses');
        }
        if (this.record.addInterval) {
            pmTypes.push('Interval');
        }
        
        let params: GtPmHistoryReportRequestDTO = {
            "maintenanceDateFrom": this.record.maintenanceDateFrom,
            "maintenanceDateTo":   this.record.maintenanceDateTo,
            "assetNumber":         this.record.assetNumber || "",
            "description":         this.record.description || "",
            "categoryCode":        this.record.categoryCode || "",
            "stockRoomLocation":   this.record.stockRoomlocation  || "",
            "assetStatusCode":     this.record.gtStatusCode  || "",
            "workCenter":          this.record.workCenter  || "",
            "locationCode":        this.record.locationCode  || "",
            "assetType":           this.record.gtype  || "",
            "stockRoom":           this.record.stockRoom  || "",
            "pmTypes":             pmTypes,
            "groupBy":             this.record.groupBy,
            "showSqlQuery":        this.record.showSqlQuery,
            "businessUnit":        this.userData.businessUnit,
            "isReportTypePDF":     this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    openAssetNumberFindForm() {
        this.assetNumberFindForm.loadComponent().then(component => {
            component.showFindForm()
        });
    }

    assetNumberFindFormGridClickOK(rows: AssetNumberFindFormResponseType) {
        if (rows && rows.selectedRows) {
            this.record.assetNumber = rows.selectedRows[0].toolNum;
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

    openWorkCenterFindForm () {
        this.workCenterFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    workCenterFindFormGridClickOK(selectedRows: WorkCenterFindFormEvent) {
        if (selectedRows && selectedRows.length > 0) {
            this.record.workCenter = selectedRows[0].workCenter;
        }
    }

    openAssetCategoryFindForm() {
        this.assetCategoryFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetCategoryFindFormGridClickOK(data: AssetCategoryFindFormEvent) {
        if (data) {
            this.record.categoryCode = data[0].caCategory;
        }
    }

    openLocationCodeFindForm() {
        let findFormParams = {
            moduleType: "GT"
        };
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
        this.assetTypeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row.length > 0) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomLocationFindForm() {
        this.stockRoomLocFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows.length > 0) {
            this.record.stockRoomlocation = rows[0].location;
        }
    }

    openStockRoomForm() {
        this.stockRoomFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row.length > 0) {
            this.record.stockRoom = row[0].stockRoom;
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
    addAnnual?: boolean;
    addInterval?: boolean;
    addMonthLy?: boolean;
    addNewArticle?: boolean;
    addQuarterly?: boolean;
    addSemiAnnual?: boolean;
    addUses?: boolean;
    addWeekly?: boolean;
    assetNumber?: string;
    categoryCode?: string;
    description?: string;
    groupBy?: string;
    gtStatusCode?: string;
    gtype?: string;
    locationCode?: string;
    maintenanceDateFrom?: Date;
    maintenanceDateTo?: Date;
    showSqlQuery?: boolean;
    stockRoom?: string;
    stockRoomlocation?: string;
    workCenter?: string;
}
