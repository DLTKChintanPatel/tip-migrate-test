'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import {GtCalibrationHistoryService} from './gtCalibrationHistory.service';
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
import { GtCalibrationHistoryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalibrationHistoryRequestDTO.model';
import { dateToFrmtDate } from 'src/sm_client/app/utils/dateUtils';
import { AssetCategoryFindFormComponent, AssetCategoryFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetCategoryFindForm/assetCategoryFindForm.component';
import { AssetStatusFindFormComponent, AssetStatusFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/assetStatusFindForm/assetStatusFindForm.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-calibration-history',
    templateUrl: './gtCalibrationHistory.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        LocationFindFormComponent,
        WorkCenterFindFormComponent,
        ToolTypeFindFormComponent,
        StockRoomFindFormComponent,
        StockRoomLocFindFormComponent,
        AssetNumberFindFormComponent,
        AssetStatusFindFormComponent,
        AssetCategoryFindFormComponent
    ],  })
export class GtCalibrationHistory extends BaseComponentController implements OnInit, OnDestroy {
    findFormLoaded: {
        locationCode?: boolean;
        project?: boolean;
        workCenter?: boolean;
        assetType?: boolean;
        stockRoom?: boolean;
        stockRoomLoc?: boolean;
        assetNumber?: boolean;
        assetStatus?: boolean;
        assetCategory?: boolean;
    } = {};
    vari: any[];
    workCenterMRUValues: string[];
    record: QueryValues = {};
    screenIsViewOnly: boolean;
    reportType: ReportType = {};

    locationFindFormComponent: LocationFindFormComponent;
    workCenterFindFormComponent: WorkCenterFindFormComponent;
    assetTypeFindFormComponent: ToolTypeFindFormComponent;
    stockRoomFindFormComponent: StockRoomFindFormComponent;
    stockRoomLocFindFormComponent: StockRoomLocFindFormComponent;
    assetNumberFindFormComponent: AssetNumberFindFormComponent;
    assetStatusFindFormComponent: AssetStatusFindFormComponent;
    assetCategoryFindFormComponent: AssetCategoryFindFormComponent;

    @ViewChild(LocationFindFormComponent) set locationFindFormInit(element: LocationFindFormComponent) {
        if (element && this.findFormLoaded.locationCode) {
            this.locationFindFormComponent = element;
            this.openLocationCodeFindForm();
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

    @ViewChild(AssetStatusFindFormComponent) set assetStatusFindFormInit(element: AssetStatusFindFormComponent) {
        if (element && this.findFormLoaded.assetStatus) {
            this.assetStatusFindFormComponent = element;
            this.openAssetStatusFindForm();
        }
    }

    @ViewChild(AssetCategoryFindFormComponent) set AssetCategoryFindFormInit(element: AssetCategoryFindFormComponent) {
        if (element && this.findFormLoaded.assetCategory) {
            this.assetCategoryFindFormComponent = element;
            this.openAssetCategoryFindForm();
        }
    }
    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private gtCalibrationHistoryService: GtCalibrationHistoryService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtCalibrationHistory", angularDataService, navigationService, null, tipSharedService, router);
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
            this.record.groupBy = "AN";
            this.record.dateCreatedTo = new Date();
            let toDate = new Date();
            toDate.setDate(toDate.getDate() - 30);
            this.record.dateCreatedFrom = toDate;
            this.workCenterMRUValues = this.gtCalibrationHistoryService.getMRUList("workCenterMRU");
        }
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
            
            if (days >= 0) {
                this.updateMRUs();
                showModal('#downloadCommentsModel');
            } else {
                this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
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
        let params: GtCalibrationHistoryRequestDTO = {
            "dateCreatedFrom": dateToFrmtDate(this.record.dateCreatedFrom),
            "dateCreatedTo":   dateToFrmtDate(this.record.dateCreatedTo),
            "toolNum":         this.record.toolNum ? this.record.toolNum : "",
            "category":        this.record.category ? this.record.category : "",
            "location":        this.record.location ? this.record.location : "",
            "gtStatusCode":    this.record.gtStatusCode ? this.record.gtStatusCode : "",
            "workCenter":      this.record.workCenter ? this.record.workCenter : "",
            "locationCode":    this.record.locationCode ? this.record.locationCode : "",
            "gtype":           this.record.gtype ? this.record.gtype : "",
            "stockRoom":       this.record.stockRoom ? this.record.stockRoom : "",
            "groupBy":         this.record.groupBy,
            "businessUnit":    this.userData.businessUnit,
            "showSql":         this.record.showSqlQuery ? "T" : "F",
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    updateMRUs () {
        if (this.record.workCenter) {
            this.gtCalibrationHistoryService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "POST", name: 'gt/gtCalibrationHistory', fields: this.prepParamsForReport()});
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
        if (data && data.length > 0 && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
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
        if (!this.screenIsViewOnly) {
            this.record.workCenter = selectedRows[0].workCenter;
        }
    }

    openAssetStatusFindForm() {
        if (this.findFormLoaded.assetStatus) {
            this.assetStatusFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.assetStatus = true;
        }
    }

    assetStatusFindFormGridClickOK(rows: AssetStatusFindFormEvent) {
        if (rows && rows.length > 0 && !this.screenIsViewOnly) {
            this.record.gtStatusCode = rows[0].gtStatusCode;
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

    openAssetCategoryFindForm() {
        if (this.findFormLoaded.assetCategory) {
            this.assetCategoryFindFormComponent.showFindForm();
        } else {
            this.findFormLoaded.assetCategory = true;
        }
    }

    assetCategoryFindFormGridClickOK(row: AssetCategoryFindFormEvent) {
        if (row && !this.screenIsViewOnly) {
            this.record.category = row[0].caCategory;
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
    gtype?: string;
    stockRoom?: string;
    groupBy?: string;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    toolNum?: string;
    category?: string;
    location?: string;
    gtStatusCode?: string;
    workCenter?: string;
    locationCode?: string;
    showSqlQuery?: string;
    supplier?: string;
    project?: string;
    contract?: string;
    priorityRating?: string;
    checkedInBy?: string;
    checkedOutBy?: string;
    workOrder?: string;
    description?: string;
    factoryCode?: string;
}
