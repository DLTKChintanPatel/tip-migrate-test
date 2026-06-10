'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { Router } from '@angular/router';
import {GtOverdueAssetsService} from './gtOverdueAssets.service';
import { LocationFindFormComponent, LocationFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component';
import { TipDownloadFileComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-download-file/tip-download-file.component';
import BaseComponentController from '../../baseComponent.controller';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { StockRoomFindFormComponent, StockRoomFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomFindForm/stockRoomFindForm.component';
import { StockRoomLocFindFormComponent, StockRoomLocFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/stockRoomLocFindForm/stockRoomLocFindForm.component';
import { ToolTypeFindFormComponent, ToolTypeFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/toolTypeFindForm/toolTypeFindForm.component';
import { MESSAGE_DIALOG_BOX } from 'src/sm_client/app/components/common/enums-angular';
import { SupplierFindFormComponent, SupplierFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { GtOverdueAssetsReportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtOverdueAssetsReportRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { fillUpFromToDatesIfNull } from 'src/sm_client/app/utils/tipElementUtils';
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from 'src/sm_client/app/components/tipBasicComponents/tip-date-field/tip-date-field.module';
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

@Component({
	selector: 'gt-overdue-assets',
    templateUrl: './gtOverdueAssets.html',
    standalone: true,
    imports: [
        CommonModule,
        TipDateFieldModule,
        FormsModule,
        TipDownloadFileComponent,
        TipAttributeDirectivesModule,
        LocationFindFormComponent,
        StockRoomFindFormComponent,
        StockRoomLocFindFormComponent,
        ToolTypeFindFormComponent,
        SupplierFindFormComponent,
        LoginIdFindFormComponent
    ],  })
export class GtOverdueAssets extends BaseComponentController implements OnInit, OnDestroy {
    vari: any[];
    siteCodeList: string[];
    workCenterMRUValues: string[];
    supplierMRUValues: string[];
    record: QueryValues = {};
    screenIsViewOnly: boolean;
    reportType: ReportType = {};

    stockRoomLocFindForm = new LazyLoadedChildHelper<StockRoomLocFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    assetTypeFindForm = new LazyLoadedChildHelper<ToolTypeFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    stockRoomFindForm = new LazyLoadedChildHelper<StockRoomFindFormComponent>();

    @ViewChild(StockRoomLocFindFormComponent) set stockRoomLocFindFormInit(e: StockRoomLocFindFormComponent) {
        this.stockRoomLocFindForm.componentSetter(e);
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

    @ViewChild(LoginIdFindFormComponent) set loginIdFindFormInit(e: LoginIdFindFormComponent) {
        this.loginIdFindForm.componentSetter(e);
    }

    @ViewChild(StockRoomFindFormComponent) set stockRoomFindFormInit(e: StockRoomFindFormComponent) {
        this.stockRoomFindForm.componentSetter(e);
    }

    @ViewChild(TipDownloadFileComponent) tipDownLoadFileComponent: TipDownloadFileComponent;

    constructor(private gtOverdueAssetsService: GtOverdueAssetsService, angularDataService: AngularDataService,
        navigationService: NavigationService, tipSharedService: TipSharedService, router: Router) {
        super("gtOverdueAssets", angularDataService, navigationService, null, tipSharedService, router);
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
            this.record.transactionBy = "E";
            this.supplierMRUValues = this.gtOverdueAssetsService.getMRUList("supplierMRU");
        }
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    triggerReport() {
        fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        let days = 0;
        if (this.record.dateCreatedFrom != null && this.record.dateCreatedTo != null) {
            days = this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        } else if ((this.record.dateCreatedTo && !this.record.dateCreatedFrom) ||
                    (!this.record.dateCreatedTo && this.record.dateCreatedFrom)) {
            days = -1;
        }
        if (days >= 0) {
            this.updateMRUs();
            showModal('#downloadCommentsModel');
        } else {
            this.tipSharedService.messageDialogBoxService.show("Enter valid date range", MESSAGE_DIALOG_BOX.OK);
        }
    }

    updateMRUs () {
        if (this.record.supplier) {
            this.gtOverdueAssetsService.addMRUEntry('supplierMRU', this.record.supplier);
        }
    }

    downloadReport () {
        hideModal('#downloadCommentsModel');
        this.tipDownLoadFileComponent.downloadFileFromServer({method: "PUT", name: 'gt/generateOverdueAssetsReport', fields: this.prepParamsForReport()});
    }

    prepParamsForReport() {
        let params: GtOverdueAssetsReportRequestDTO = {
            "dateCreatedFrom":   this.record.dateCreatedFrom,
            "dateCreatedTo":     this.record.dateCreatedTo,
            "locationCode":      this.record.locationCode ? this.record.locationCode : "",
            "employee":          this.record.employee ? this.record.employee.toLowerCase() : "",
            "supplier":          this.record.supplier ? this.record.supplier : "",
            "assetType":         this.record.gtype ? this.record.gtype : "",
            "stockRoomLocation": this.record.stockRoomlocation ? this.record.stockRoomlocation : "",
            "stockRoom":         this.record.stockRoom ? this.record.stockRoom : "",
            "transactionBy":     this.record.transactionBy,
            "showSqlQuery":      this.record.showSqlQuery,
            "businessUnit":      this.userData.businessUnit,
            "isReportTypePDF":  this.reportType.value == "EXCEL" ? false : true
        };

        return params;
    }

    openStockRoomLocationFindForm() {
        this.stockRoomLocFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomLocFindFormGridClickOK(rows: StockRoomLocFindFormEvent) {
        if (rows.length > 0 && !this.screenIsViewOnly) {
            this.record.stockRoomlocation = rows[0].location;
        }
    }

    openEmployeeFindForm() {
        this.loginIdFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    loginIdFindFormGridClickOK(data: LoginIdFindFormEvent) {
        if (!this.screenIsViewOnly) {
            this.record.employee = data[0].loginId;
        }    
    }

    openSupplierFindForm () {
        this.supplierFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    supplierFindFormGridClickOK(selectedRow: SupplierFindFormEvent) {
        if (selectedRow && !this.screenIsViewOnly) {
            this.record.supplier = selectedRow[0].supplierNumber;
        }
    }

    openLocationCodeFindForm() {
        let findFormParams = {
            moduleType: "GT",
        };
        this.locationFindForm.loadComponent().then(component => {
            component.showFindForm(findFormParams, false);
        });
    }

    locationFindFormGridClickOK(data: LocationFindFormEvent) {
        if (data && data.length > 0 && !this.screenIsViewOnly) {
            this.record.locationCode = data[0].locateCode;
        }
    }

    openAssetTypeFindForm() {
        this.assetTypeFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    assetTypeFindFormGridClickOK(row: ToolTypeFindFormEvent) {
        if (row.length > 0 && !this.screenIsViewOnly) {
            this.record.gtype = row[0].gtype;
        }
    }

    openStockRoomForm() {
        this.stockRoomFindForm.loadComponent().then(component => {
            component.showFindForm();
        });
    }

    stockRoomFindFormGridClickOK(row: StockRoomFindFormEvent) {
        if (row.length > 0 && !this.screenIsViewOnly) {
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
    supplier?: string;
    gtype?: string;
    stockRoom?: string;
    groupBy?: string;
    reportSelection?: string;
    reportOption?: string;
    orderBy?: string;
    useToolFilter?: boolean;
    dateCreatedFrom?: Date;
    dateCreatedTo?: Date;
    transactionBy?: string;
    locationCode?: string;
    employee?: string;
    stockRoomlocation?: string;
    showSqlQuery?: boolean;
    siteCode?: string;
}
